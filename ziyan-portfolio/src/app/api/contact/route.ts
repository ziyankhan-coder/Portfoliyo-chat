import { NextResponse } from "next/server";
const limits={name:120,email:254,type:80,company:160,message:4000,budget:100,timeline:120,website:200} as const;
const types=["Job opportunity","Freelance project","Website maintenance","Other"];
export async function POST(request:Request) {
  const endpoint=process.env.CONTACT_WEBHOOK_URL;
  if(!endpoint)return NextResponse.json({error:"Contact delivery is not configured"},{status:503});
  try{
    const url=new URL(endpoint);
    if(url.protocol!=="https:")return NextResponse.json({error:"Invalid delivery configuration"},{status:503});
    const raw=await request.text();
    if(raw.length>10000)return NextResponse.json({error:"Message is too long"},{status:413});
    const data:Record<string,unknown>=JSON.parse(raw);
    const clean:Record<string,string>={};
    for (const [key,max] of Object.entries(limits)){
      const value=data[key]??"";
      if(typeof value!=="string"||value.length>max)return NextResponse.json({error:"Invalid inquiry"},{status:400});
      clean[key]=value.trim();
    }
    if(clean.website||!clean.name||!/^\S+@\S+\.\S+$/.test(clean.email)||!types.includes(clean.type)||!clean.message)return NextResponse.json({error:"Invalid inquiry"},{status:400});
    delete clean.website;
    const token=process.env.CONTACT_WEBHOOK_TOKEN;
    const response=await fetch(url,{method:"POST",headers:{"Content-Type":"application/json",...(token?{"Authorization":`Bearer ${token}`}:{})},body:JSON.stringify(clean),signal:AbortSignal.timeout(10000),redirect:"error"});
    if(!response.ok)throw Error("delivery failed");
    return NextResponse.json({ok:true});
  }catch{return NextResponse.json({error:"Could not send inquiry"},{status:502})}
}
