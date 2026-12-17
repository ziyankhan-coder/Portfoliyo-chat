import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const maxDuration = 25;

const types = ["General inquiry","Job opportunity","Freelance project","Website maintenance","Other"];
const limits = {name:120,email:254,type:80,message:4000,website:200} as const;
const maxBodyBytes = 24000;
type Inquiry = {name:string;email:string;type:string;message:string};

function error(status:number,message:string){
  return NextResponse.json({ok:false,error:message},{status});
}

async function readBody(request:Request){
  if(Number(request.headers.get("content-length"))>maxBodyBytes)return null;
  if(!request.body)return "";
  const reader=request.body.getReader();
  const decoder=new TextDecoder();
  let size=0,raw="";
  try{
    while(true){
      const {done,value}=await reader.read();
      if(done)break;
      size+=value.byteLength;
      if(size>maxBodyBytes){await reader.cancel();return null}
      raw+=decoder.decode(value,{stream:true});
    }
    return raw+decoder.decode();
  }finally{reader.releaseLock()}
}

function validate(data:unknown):Inquiry|null{
  if(!data||typeof data!=="object"||Array.isArray(data))return null;
  const input=data as Record<string,unknown>;
  const clean:Record<string,string>={};
  for(const [key,max] of Object.entries(limits)){
    const value=input[key]??"";
    if(typeof value!=="string"||value.length>max)return null;
    clean[key]=value.trim();
  }
  clean.type ||= "General inquiry";
  if(clean.website||!clean.name||/[\x00-\x1f\x7f]/.test(clean.name)||!clean.message||
    !/^[^\s@<>(),;:"\\\[\]]+@[^\s@<>(),;:"\\\[\]]+\.[^\s@<>(),;:"\\\[\]]+$/.test(clean.email)||
    !types.includes(clean.type))return null;
  return {name:clean.name,email:clean.email,type:clean.type,message:clean.message};
}

function httpsUrl(value:string|undefined){
  if(!value)return null;
  try {
    const url=new URL(value);
    return url.protocol==="https:"&&!url.username&&!url.password&&!url.hash?url:null;
  } catch{return null}
}

export async function POST(request:Request){
  if(!request.headers.get("content-type")?.toLowerCase().startsWith("application/json"))
    return error(415,"Expected JSON");
  // Browser submissions should originate on this site.
  const origin=request.headers.get("origin");
  if(origin&&origin!==new URL(request.url).origin)return error(403,"Invalid origin");

  let inquiry:Inquiry|null;
  try{
    const raw=await readBody(request);
    if(raw===null)return error(413,"Message is too long");
    inquiry=validate(JSON.parse(raw));
  }catch{return error(400,"Invalid inquiry")}
  if(!inquiry)return error(400,"Invalid inquiry");

  const googleUrl=httpsUrl(process.env.CONTACT_GOOGLE_SCRIPT_URL);
  const secret=process.env.CONTACT_GOOGLE_SCRIPT_SECRET;
  const webhookUrl=httpsUrl(process.env.CONTACT_WEBHOOK_URL);
  const useGoogle=Boolean(process.env.CONTACT_GOOGLE_SCRIPT_URL||secret);
  if(useGoogle&&(!googleUrl||googleUrl.origin!=="https://script.google.com"||
    !/^\/macros\/s\/[\w-]+\/exec$/.test(googleUrl.pathname)||googleUrl.search||!secret||!/^[a-f0-9]{64}$/i.test(secret)))
    return error(503,"Contact delivery is not configured");
  if(!useGoogle&&!webhookUrl)return error(503,"Contact delivery is not configured");

  try{
    const signal=AbortSignal.timeout(17000);
    let response:Response;
    if(useGoogle&&googleUrl){
      response=await fetch(googleUrl,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...inquiry,secret}),signal,redirect:"manual"});
      // Apps Script ContentService returns its JSON through a one-time Google-hosted URL.
      if([301,302,303].includes(response.status)){
        const resultUrl=httpsUrl(response.headers.get("location")??undefined);
        if(!resultUrl||resultUrl.origin!=="https://script.googleusercontent.com")throw new Error("Unexpected redirect");
        response=await fetch(resultUrl,{method:"GET",signal,redirect:"error",cache:"no-store"});
      }
    }else{
      const token=process.env.CONTACT_WEBHOOK_TOKEN;
      response=await fetch(webhookUrl!,{method:"POST",headers:{"Content-Type":"application/json",...(token?{Authorization:`Bearer ${token}`}:{})},body:JSON.stringify(inquiry),signal,redirect:"error"});
    }
    if(response.status===429)return error(429,"Please try again later");
    if(!response.ok)throw new Error("Delivery failed");
    const result=await response.json();
    if(result?.ok===true)return NextResponse.json({ok:true});
    if(result?.code==="RATE_LIMIT")return error(429,"Please try again later");
    throw new Error("Delivery not confirmed");
  }catch{return error(502,"Sending could not be confirmed")}
}
