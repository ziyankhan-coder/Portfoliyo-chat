import {test} from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import vm from "node:vm";
import ts from "typescript";

const source=readFileSync(new URL("../src/components/mobileMotion.ts",import.meta.url),"utf8");
const code=ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText;

function scene(kind, top=950, parentElement=null) {
  const visual={textContent:"5000+"};
  const counter={dataset:{count:"5000",countFinal:"5,000+",countSuffix:"+"},querySelector:()=>visual};
  return {
    kind, dataset:{}, parentElement, counter, visual,
    getBoundingClientRect:()=>({top}),
    matches:(selectors)=>selectors.split(",").includes(kind),
    contains:element=>element===kind,
    querySelector:selector=>selector==="[data-count]"&&kind==="[data-metric]"?counter:null
  };
}
function harness(nodes,{observer=true,focused=null}={}){
  let now=0,id=0;
  const instances=[];
  const frames=new Map(),exports={};
  class IntersectionObserver {
    constructor(callback,options){this.callback=callback;this.options=options;this.observed=new Set();instances.push(this)}
    observe(element){this.observed.add(element)}
    unobserve(element){this.observed.delete(element)}
    disconnect(){this.observed.clear()}
    enter(element){if(this.observed.has(element))this.callback([{target:element,isIntersecting:true}])}
  }
  vm.runInNewContext(code,{
    exports,
    document:{querySelectorAll:()=>nodes,activeElement:focused},
    window:{innerHeight:800},
    IntersectionObserver:observer?IntersectionObserver:undefined,
    performance:{now:()=>now},
    requestAnimationFrame:cb=>{frames.set(++id,cb);return id},
    cancelAnimationFrame:i=>frames.delete(i)
  });
  return {
    start:exports.installMobileMotion,
    get observed(){return instances[0]?.observed},
    enter:element=>instances[0].enter(element),
    get options(){return instances[0]?.options},
    get pendingFrames(){return frames.size},
    tick:time=>{now=time;const callbacks=[...frames.values()];frames.clear();callbacks.forEach(cb=>cb(now))}
  };
}

test("mobile scenes stay visible until entry; do not animate the initial reading position or nested targets",()=>{
  const visible=scene(".about-heading",100), card=scene("[data-reveal]"),
    line=scene("[data-reveal]",1000,{closest:()=>card}), heading=scene("[data-white-heading]"),
    career=scene("[data-dark-row]"), preview=scene(".project-preview"), stack=scene(".featured-skills");
  const h=harness([visible,card,line,heading,career,preview,stack]);
  const stop=h.start();
  assert.equal(h.options.rootMargin,"0px 0px -12% 0px");
  assert.equal(h.observed.size,5);
  assert.equal(visible.dataset.mobileEnter,undefined);
  assert.equal(card.dataset.mobileEnter,undefined);
  [card,heading,career,preview,stack].forEach(h.enter);
  assert.deepEqual([card,heading,career,preview,stack].map(el=>el.dataset.mobileEnter),["card","heading","career","media","stack"]);
  assert.equal(h.observed.size,0);
  assert.equal(line.dataset.mobileEnter,undefined);
  stop();
  assert.equal(card.dataset.mobileEnter,undefined);
  assert.equal(heading.dataset.mobileEnter,undefined);
});

test("counter animation returns exact final content and cleanup cancels pending work",()=>{
  const metric=scene("[data-metric]"), another=scene("[data-metric]");
  const h=harness([metric,another]);
  const stop=h.start();
  h.enter(metric);
  assert.equal(h.pendingFrames,1);
  h.tick(300);
  assert.notEqual(metric.visual.textContent,"5,000+");
  h.tick(700);
  assert.equal(metric.visual.textContent,"5,000+");
  assert.equal(h.pendingFrames,0);
  h.enter(another);
  h.tick(900);
  assert.notEqual(another.visual.textContent,"5,000+");
  stop();
  assert.equal(another.visual.textContent,"5,000+");
  assert.equal(h.pendingFrames,0);
  assert.equal(another.dataset.mobileEnter,undefined);
});

test("focused scenes do not move; no observer support leaves the page static",()=>{
  const focused=scene("[data-reveal]");
  const h=harness([focused],{focused:"[data-reveal]"});
  h.start();
  h.enter(focused);
  assert.equal(focused.dataset.mobileEnter,undefined);
  assert.equal(h.observed.size,0);
  assert.equal(harness([focused],{observer:false}).start(),undefined);
});
