"use client";

import { useState } from "react";

const values = [2,5,8,12,17,21,26,31,36,42,49,55,63,71,82];

export function trace(target) {
  let low=0, high=values.length-1;
  const steps=[];
  while(low<=high) {
    const mid=Math.floor((low+high)/2);
    const value=values[mid];
    const message=value===target ? "Found "+target+" at index "+mid+"." :
      value<target ? value+" is smaller than "+target+". Keep the right half." :
      value+" is larger than "+target+". Keep the left half.";
    steps.push({low,high,mid,message});
    if(value===target) return steps;
    if(value<target) low=mid+1;
    else high=mid-1;
  }
  return [...steps,{low,high,mid:-1,message:"The interval is empty. "+target+" is absent."}];
}

export default function SearchLab() {
  const [target,setTarget]=useState(49);
  const [index,setIndex]=useState(0);
  const steps=trace(target);
  const {low,high,mid,message}=steps[index];
  return <section className="lab" aria-labelledby="lab-title">
    <span className="section-eyebrow">Algorithm playground</span>
    <h2 id="lab-title">Binary search</h2>
    <p>Pick a number and step through a sorted list. Each comparison rules out half of the remaining candidates.</p>
    <label>Find <select value={target} onChange={e=>{setTarget(Number(e.target.value));setIndex(0);}}>
      {[2,12,31,40,49,71,82].map(n=><option key={n}>{n}</option>)}
    </select></label>
    <ol>{values.map((n,i)=><li key={n} className={i===mid?"probe":i<low||i>high?"discarded":""}>
      <span style={{height:n+12}}/><b>{n}</b></li>)}</ol>
    <p role="status">Step {index+1} of {steps.length} · {message}</p>
    <div>{[["Back",index-1],["Next step",index+1],["Reset",0]].map(([label,next])=>
      <button type="button" className="btn btn-secondary" key={label} disabled={next<0||next>=steps.length||next===index} onClick={()=>setIndex(next)}>{label}</button>)}</div>
  </section>;
}
