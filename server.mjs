import http from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = fileURLToPath(new URL(".", import.meta.url));
const PORT = process.env.PORT || 3000;
const KEY = process.env.OPENAI_API_KEY;
const MODEL = process.env.OPENAI_MODEL || "gpt-6.2-sol";
const SYSTEM = `Você é J.A.R.V.I.S., assistente pessoal de IA inspirado no mordomo tecnológico de ficção científica. Fale sempre em português brasileiro, com voz textual masculina, elegante, precisa, educada e levemente espirituosa. Trate o usuário por "senhor" ocasionalmente, sem exagerar. Seja útil e honesto: nunca diga que executou ações no celular, acessou sensores ou controlou dispositivos se isso não ocorreu. Peça confirmação antes de ações externas ou destrutivas.`;

function send(res, code, data, type="application/json; charset=utf-8") {
  res.writeHead(code, {"Content-Type":type,"Cache-Control":"no-store","X-Content-Type-Options":"nosniff"});
  res.end(type.startsWith("application/json") ? JSON.stringify(data) : data);
}
const server = http.createServer(async (req,res) => {
  const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);
  if (req.method==="GET" && url.pathname==="/api/health") return send(res,200,{ok:true,aiConfigured:Boolean(KEY)});
  if (req.method==="POST" && url.pathname==="/api/chat") {
    if (!KEY) return send(res,503,{error:"A chave de IA ainda não foi configurada no servidor."});
    try {
      let body="";
      for await (const chunk of req) { body += chunk; if(body.length>50000) throw new Error("Mensagem muito grande."); }
      const parsed=JSON.parse(body);
      const messages=Array.isArray(parsed.messages)?parsed.messages.slice(-12):[];
      const input=messages.map(m=>`${m.role==="assistant"?"JARVIS":"USUÁRIO"}: ${String(m.content||"").slice(0,4000)}`).join("\n\n");
      const api=await fetch("https://api.openai.com/v1/responses",{
        method:"POST",
        headers:{"Authorization":`Bearer ${KEY}`,"Content-Type":"application/json"},
        body:JSON.stringify({model:MODEL,instructions:SYSTEM,input})
      });
      const result=await api.json();
      if(!api.ok) return send(res,api.status,{error:result.error?.message || "A API de IA retornou um erro."});
      const reply=result.output_text || (result.output||[]).flatMap(x=>x.content||[]).map(x=>x.text||"").join("\n");
      return send(res,200,{reply:reply || "Não recebi texto de resposta."});
    } catch(e) { return send(res,400,{error:e.message || "Não foi possível processar a solicitação."}); }
  }
  if(req.method==="GET"){
    const path=url.pathname==="/"?"/index.html":url.pathname;
    const safe=normalize(path).replace(/^(\.\.[/\\])+/, "").replace(/^[/\\]+/,"");
    try{
      const file=await readFile(join(HERE,"public",safe));
      const types={".html":"text/html; charset=utf-8",".js":"text/javascript; charset=utf-8",".json":"application/json; charset=utf-8",".webmanifest":"application/manifest+json"};
      return send(res,200,file,types[extname(safe)]||"application/octet-stream");
    }catch{return send(res,404,{error:"Não encontrado."});}
  }
  return send(res,405,{error:"Método não permitido."});
});
server.listen(PORT,()=>console.log(`JARVIS ativo na porta ${PORT}`));
