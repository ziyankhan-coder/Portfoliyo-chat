// Network-free tests: exercise the actual route and Apps Script with mocked mail services.
import {test} from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {resolve} from "node:path";
import {fileURLToPath} from "node:url";
import {createRequire} from "node:module";
import {createHash} from "node:crypto";
import vm from "node:vm";
import ts from "typescript";
const require = createRequire(import.meta.url);

const ROOT = fileURLToPath(new URL("../",import.meta.url));
const SECRET = "a".repeat(64); // test-only fixture, never used in a deployment
const sample = {name:"Test Visitor", email:"test@example.com",type:"Job opportunity",message:"A test inquiry.",website:""};
const scriptUrl = "https://script.google.com/macros/s/TEST_DEPLOYMENT/exec";
const resultUrl = "https://script.googleusercontent.com/macros/echo?test=1";

const transpiled = ts.transpileModule(readFileSync(resolve(ROOT, "src/app/api/contact/route.ts"),"utf8"),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText;
function route(env, fetch) {
  const localExports = {};
  vm.runInNewContext(transpiled,{
    exports:localExports,
    require,
    process:{env},
    fetch, URL, AbortSignal, TextDecoder, Response, Request,
  });
  return localExports.POST;
}
function req(body=sample,headers={}) {
  return new Request("https://portfolio.example/api/contact",{
    method:"POST",headers:{"Content-Type":"application/json",...headers},body:JSON.stringify(body)
  });
}
const json = (data,status=200)=>Response.json(data,{status});
const googleEnv = {CONTACT_GOOGLE_SCRIPT_URL:scriptUrl,CONTACT_GOOGLE_SCRIPT_SECRET:SECRET};

test("Google redirect is followed by GET, only to Google's result host; acceptance returns success",async()=>{
  const calls=[];
  const post=route(googleEnv,async(url,opts)=>{
    calls.push({url:String(url),opts});
    return calls.length===1?new Response(null,{status:302,headers:{Location:resultUrl}}):json({ok:true});
  });
  const response=await post(req());
  assert.equal(response.status,200);
  assert.deepEqual(await response.json(),{ok:true});
  assert.equal(calls[0].url,scriptUrl);
  assert.deepEqual(JSON.parse(calls[0].opts.body),{name:sample.name,email:sample.email,type:sample.type,message:sample.message,secret:SECRET});
  assert.equal(calls[1].url,resultUrl);
  assert.equal(calls[1].opts.method,"GET");
  assert.equal(calls[1].opts.body,undefined);
});
test("missing config, invalid request, honeypot and cross-origin never call mail service",async()=>{
  const never=()=>assert.fail("Unexpected provider request");
  assert.equal((await route({},never)(req())).status,503);
  assert.equal((await route({...googleEnv,CONTACT_GOOGLE_SCRIPT_SECRET:"invalid"},never)(req())).status,503);
  const post=route(googleEnv,never);
  assert.equal((await post(req({...sample,email:"wrong"}))).status,400);
  assert.equal((await post(req({...sample,email:"valid@example.com\nBcc:other@example.com"}))).status,400);
  assert.equal((await post(req({...sample,name:" "}))).status,400);
  assert.equal((await post(req({...sample,website:"spam"}))).status,400);
  assert.equal((await post(req(sample,{origin:"https://somewhere.example"}))).status,403);
  assert.equal((await post(req({...sample,message:"x".repeat(25000)}))).status,413);
});
test("provider non-confirmation, errors, bad redirects and rate limits stay failures",async()=>{
  const cases=[
    [()=>json({ok:false,code:"DELIVERY_FAILED"}),502],
    [()=>json({ok:false,code:"RATE_LIMIT"}),429],
    [()=>json({message:"ok"}),502],
    [()=>new Response("<html>Login required</html>"),502],
    [()=>new Response(null,{status:302,headers:{Location:"https://elsewhere.example/result"}}),502],
    [()=>{throw new Error("network failure")},502]
  ];
  for(const [fetch,status] of cases){
    const response=await route(googleEnv,fetch)(req());
    assert.equal(response.status,status);
    assert.equal((await response.json()).ok,false);
  }
});
test("optional type defaults to general; webhook must explicitly confirm mail acceptance",async()=>{
  const post=route({CONTACT_WEBHOOK_URL:"https://mail.example/send",CONTACT_WEBHOOK_TOKEN:"test-token"},async(url,opts)=>{
    assert.equal(String(url),"https://mail.example/send");
    assert.equal(opts.headers.Authorization,"Bearer test-token");
    assert.equal(JSON.parse(opts.body).type,"General inquiry");
    return json({ok:true});
  });
  assert.equal((await post(req({...sample,type:""}))).status,200);
});

function appsScript({quota=100,fail=false}={}){
  const props=new Map([["CONTACT_SECRET",SECRET]]);
  const cache=new Map();
  const mail=[];
  let locked=false;
  const context=vm.createContext({
    PropertiesService:{getScriptProperties:()=>({getProperty:key=>props.get(key),setProperty:(key,value)=>props.set(key,value)})},
    CacheService:{getScriptCache:()=>({get:key=>cache.get(key),put:(key,value)=>cache.set(key,value)})},
    LockService:{getScriptLock:()=>({tryLock:()=>{if(locked)return false;locked=true;return true},releaseLock:()=>{locked=false}})},
    Utilities:{DigestAlgorithm:{SHA_256:"sha256"},computeDigest:(alg,txt)=>createHash(alg).update(txt).digest(),base64EncodeWebSafe:bytes=>Buffer.from(bytes).toString("base64url")},
    MailApp:{getRemainingDailyQuota:()=>quota,sendEmail:message=>{if(fail)throw new Error("mock mail error");mail.push(message)}},
    ContentService:{MimeType:{JSON:"json"},createTextOutput:text=>({setMimeType:()=>JSON.parse(text)})}
  });
  vm.runInContext(readFileSync(resolve(ROOT,"integrations/google-apps-script/Code.gs"),"utf8"),context);
  return {send:body=>context.doPost({postData:{contents:JSON.stringify(body)}}),mail,props};
}
test("script authenticates, sends to fixed approved recipient and sets reply-to",()=>{
  const {send,mail}=appsScript();
  assert.equal(send({...sample,secret:"wrong"}).code,"UNAUTHORIZED");
  assert.equal(send({...sample,secret:SECRET,email:"bad"}).code,"INVALID");
  assert.equal(mail.length,0);
  assert.equal(send({...sample,secret:SECRET,to:"unapproved@example.com"}).ok,true);
  assert.equal(mail.length,1);
  assert.equal(mail[0].to,"ziyankhan809@gmail.com");
  assert.equal(mail[0].replyTo,sample.email);
  assert.match(mail[0].body,/A test inquiry\./);
  assert.equal(send({...sample,secret:SECRET}).ok,true);
  assert.equal(send({...sample,secret:SECRET}).ok,true);
  assert.equal(send({...sample,secret:SECRET}).code,"RATE_LIMIT");
  assert.equal(mail.length,3);
});
test("script respects quota and daily cap, and does not report success when sending fails",()=>{
  const limited=appsScript({quota:0});
  assert.equal(limited.send({...sample,secret:SECRET}).code,"RATE_LIMIT");
  const failing=appsScript({fail:true});
  assert.equal(failing.send({...sample,secret:SECRET}).code,"DELIVERY_FAILED");
  assert.equal(failing.mail.length,0);
  const capped=appsScript();
  capped.props.set("contact.daily",JSON.stringify({day:new Date().toISOString().slice(0,10),count:30}));
  assert.equal(capped.send({...sample,secret:SECRET}).code,"RATE_LIMIT");
  assert.equal(capped.mail.length,0);
});
