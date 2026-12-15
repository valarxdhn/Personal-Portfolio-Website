// Overlap atlas generation with the island meshes. Abort on navigation and
// use the same local generator if the browser disallows workers.
export function prepareClouds(signal){
  return new Promise(resolve=>{
    let worker,timer;
    function finish(tiles=null){
      clearTimeout(timer);
      signal.removeEventListener("abort",cancel);
      worker?.terminate();
      resolve(tiles);
    }
    const cancel=()=>finish();
    try{
      worker=new Worker(new URL("./cloud.worker.js",import.meta.url));
      signal.addEventListener("abort",cancel,{once:true});
      worker.onmessage=event=>finish(event.data);
      worker.onerror=event=>{event.preventDefault();cancel();};
      worker.onmessageerror=cancel;
      timer=setTimeout(cancel,800);
      worker.postMessage(window.innerWidth<800||navigator.hardwareConcurrency<=4?256:384);
    }catch{cancel();}
  });
}
