export function randomSource(seed) {
  return () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

// A repeatable turbulence field shared by the mineral grain and cloud boundaries.
export function turbulence(random) {
  const table=new Float32Array(65536);
  for(let i=0;i<table.length;i++)table[i]=random();
  return (x,y)=>{
    const i=Math.floor(x),j=Math.floor(y),a=x-i,b=y-j;
    const l=(j&255)*256, h=((j+1)&255)*256, p=i&255,q=(i+1)&255;
    return ((1-a)*table[l+p]+a*table[l+q])*(1-b)+((1-a)*table[h+p]+a*table[h+q])*b;
  };
}
