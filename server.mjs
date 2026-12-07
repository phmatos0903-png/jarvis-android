
import http from "node:http";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = process.env.PORT || 3000;

const server = http.createServer(async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    res.writeHead(204);
    return res.end();
  }

  if (req.url === "/api/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(JSON.stringify({
      ok: true,
      aiConfigured: true,
      mode: "local-gratuito"
    }));
  }

  if (req.url === "/api/chat" && req.method === "POST") {
    let body = "";

    req.on("data", chunk => body += chunk);

    req.on("end", () => {
      try {
        const data = JSON.parse(body);
        const messages = data.messages || [];
        const last = messages.filter(m => m.role === "user").pop();
        const question = (last?.content || "").toLowerCase();

        let reply = "Ainda estou aprendendo, senhor. Pode me explicar de outra maneira?";

        if (question.includes("quem é você")) {
          reply = "Sou JARVIS, seu assistente pessoal. Estou funcionando gratuitamente em modo local, senhor.";
        } else if (question.includes("seu nome")) {
          reply = "Meu nome é JARVIS: Just A Rather Very Intelligent System.";
        } else if (question.includes("olá") || question.includes("oi") || question.includes("bom dia")) {
          reply = "Olá, senhor! Sistemas funcionando. Como posso ajudar?";
        } else if (question.includes("horas") || question.includes("hora")) {
          reply = "Agora são " + new Date().toLocaleTimeString("pt-BR") + ", senhor.";
        } else if (question.includes("data") || question.includes("dia é hoje")) {
          reply = "Hoje é " + new Date().toLocaleDateString("pt-BR") + ", senhor.";
        } else if (question.includes("obrigado") || question.includes("valeu")) {
          reply = "Sempre à disposição, senhor.";
        } else if (question.includes("piada")) {
          reply = "Por que o computador foi ao médico? Porque estava com um vírus!";
        } else if (question.includes("ajuda") || question.includes("o que você faz")) {
          reply = "Posso cumprimentar, informar a hora e a data, contar piadas e responder a alguns comandos. Ainda estou em desenvolvimento, senhor.";
        } else {
          const match = question.match(/(-?\d+(?:[.,]\d+)?)\s*([+*/x-])\s*(-?\d+(?:[.,]\d+)?)/);
          if (match) {
            const a = Number(match[1].replace(",", "."));
            const b = Number(match[3].replace(",", "."));
            const op = match[2];
            let result;
            if (op === "+") result = a + b;
            if (op === "-") result = a - b;
            if (op === "*" || op === "x") result = a * b;
            if (op === "/") result = b === 0 ? "indefinido (divisão por zero)" : a / b;
            reply = "O resultado é " + result + ", senhor.";
          }
        }

        res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
        res.end(JSON.stringify({ reply }));
      } catch {
        res.writeHead(400, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: "Não consegui entender a solicitação." }));
      }
    });
    return;
  }

  if (req.url === "/" || req.url === "/index.html") {
    try {
      const html = await readFile(path.join(__dirname, "public", "index.html"));
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      return res.end(html);
    } catch {
      res.writeHead(404);
      return res.end("Interface não encontrada.");
    }
  }

  res.writeHead(404, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ error: "Não encontrado." }));
});

server.listen(PORT, "0.0.0.0", () => {
  console.log("JARVIS gratuito iniciado na porta " + PORT);
});
import http from "node:http";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = process.env.PORT || 3000;

const server = http.createServer(async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    res.writeHead(204);
    return res.end();
  }

  if (req.url === "/api/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(JSON.stringify({
      ok: true,
      aiConfigured: true,
      mode: "local-gratuito"
    }));
  }

  if (req.url === "/api/chat" && req.method === "POST") {
    let body = "";

    req.on("data", chunk => body += chunk);

    req.on("end", () => {
      try {
        const data = JSON.parse(body);
        const messages = data.messages || [];
        const last = messages.filter(m => m.role === "user").pop();
        const question = (last?.content || "").toLowerCase();

        let reply = "Ainda estou aprendendo, senhor. Pode me explicar de outra maneira?";

        if (question.includes("quem é você")) {
          reply = "Sou JARVIS, seu assistente pessoal. Estou funcionando gratuitamente em modo local, senhor.";
        } else if (question.includes("seu nome")) {
          reply = "Meu nome é JARVIS: Just A Rather Very Intelligent System.";
        } else if (question.includes("olá") || question.includes("oi") || question.includes("bom dia")) {
          reply = "Olá, senhor! Sistemas funcionando. Como posso ajudar?";
        } else if (question.includes("horas") || question.includes("hora")) {
          reply = "Agora são " + new Date().toLocaleTimeString("pt-BR") + ", senhor.";
        } else if (question.includes("data") || question.includes("dia é hoje")) {
          reply = "Hoje é " + new Date().toLocaleDateString("pt-BR") + ", senhor.";
        } else if (question.includes("obrigado") || question.includes("valeu")) {
          reply = "Sempre à disposição, senhor.";
        } else if (question.includes("piada")) {
          reply = "Por que o computador foi ao médico? Porque estava com um vírus!";
        } else if (question.includes("ajuda") || question.includes("o que você faz")) {
          reply = "Posso cumprimentar, informar a hora e a data, contar piadas e responder a alguns comandos. Ainda estou em desenvolvimento, senhor.";
        } else {
          const match = question.match(/(-?\d+(?:[.,]\d+)?)\s*([+*/x-])\s*(-?\d+(?:[.,]\d+)?)/);
          if (match) {
            const a = Number(match[1].replace(",", "."));
            const b = Number(match[3].replace(",", "."));
            const op = match[2];
            let result;
            if (op === "+") result = a + b;
            if (op === "-") result = a - b;
            if (op === "*" || op === "x") result = a * b;
            if (op === "/") result = b === 0 ? "indefinido (divisão por zero)" : a / b;
            reply = "O resultado é " + result + ", senhor.";
          }
        }

        res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
        res.end(JSON.stringify({ reply }));
      } catch {
        res.writeHead(400, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: "Não consegui entender a solicitação." }));
      }
    });
    return;
  }

  if (req.url === "/" || req.url === "/index.html") {
    try {
      const html = await readFile(path.join(__dirname, "public", "index.html"));
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      return res.end(html);
    } catch {
      res.writeHead(404);
      return res.end("Interface não encontrada.");
    }
  }

  res.writeHead(404, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ error: "Não encontrado." }));
});

server.listen(PORT, "0.0.0.0", () => {
  console.log("JARVIS gratuito iniciado na porta " + PORT);
});
