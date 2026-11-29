import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { join, extname, normalize } from "node:path";
const root=join(process.cwd(),"out");
const types={".html":"text/html; charset=utf-8",".css":"text/css",".js":"text/javascript",".svg":"image/svg+xml",".png":"image/png",".ico":"image/x-icon",".woff2":"font/woff2"};
createServer(async(req,res)=>{try{let pathname=decodeURIComponent(new URL(req.url||"/","http://localhost").pathname);let path=normalize(join(root,pathname));if(!path.startsWith(root)){res.writeHead(403).end();return}if(pathname.endsWith("/"))path=join(path,"index.html");else if(!extname(path)){try{const s=await stat(path);if(s.isDirectory())path=join(path,"index.html")}catch{path+= ".html"}}const data=await readFile(path);res.writeHead(200,{"content-type":types[extname(path)]||"application/octet-stream"}).end(data)}catch{res.writeHead(404).end("Not found")}}).listen(Number(process.env.PORT)||3000,()=>console.log("Static portfolio ready on http://localhost:"+(process.env.PORT||3000)));
