const http=require('node:http'),fs=require('node:fs'),path=require('node:path')
http.createServer((req,res)=>{
 const name=req.url.split('?')[0].slice(1)||'index.html'
 const type={'.html':'text/html; charset=utf-8','.js':'text/javascript','.json':'application/json','.bin':'application/octet-stream'}[path.extname(name)]
 if(!type||! /^(model\/)?[\w.-]+$/.test(name))return res.writeHead(404).end()
 fs.readFile(path.join(__dirname,name),(err,data)=>err?res.writeHead(404).end():res.writeHead(200,{'Content-Type':type}).end(data))
}).listen(8766,'127.0.0.1',()=>console.log('http://127.0.0.1:8766/'))

