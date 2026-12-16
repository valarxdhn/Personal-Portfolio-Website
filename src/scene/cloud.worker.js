import { cloudPixels, seeds } from "./cloudPixels";

self.onmessage=({data:size})=>{
  const tiles=seeds.map(seed=>cloudPixels(seed,size,size*.75));
  self.postMessage(tiles,{transfer:tiles.map(tile=>tile.buffer)});
};
