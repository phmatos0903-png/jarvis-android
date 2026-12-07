JARVIS AI ANDROID - PROTOTIPO 0.2

O QUE ESTA PRONTO
- Interface responsiva para Android.
- Conversa por texto com a API OpenAI Responses.
- Histórico curto de conversa na sessão.
- Leitura das respostas em voz alta (voz disponível no navegador).
- Entrada por voz via reconhecimento do navegador.
- Manifesto PWA básico para instalação pelo navegador.

IMPORTANTE
- Este projeto precisa ser hospedado em um serviço que execute Node.js.
- A chave OPENAI_API_KEY deve ser cadastrada como variável secreta no serviço de hospedagem.
- NUNCA coloque a chave no HTML, no JavaScript do navegador, em mensagens ou em repositório público.
- A API pode gerar custos separados da assinatura ChatGPT. Verifique preços e limites antes de ativar.
- A palavra "JARVIS" é experimental: não funciona como hotword permanente com a tela bloqueada.
- A voz depende das vozes instaladas no Android/navegador.
- Ainda não controla o sistema Android nem executa ações fora desta página.

CONFIGURACAO DO SERVIDOR
1. Use um serviço de hospedagem compatível com Node.js (por exemplo, Replit).
2. Envie/import o conteúdo desta pasta para um projeto Node.js.
3. Configure o comando de inicialização: npm start
4. Nas variáveis de ambiente/secrets do serviço, crie OPENAI_API_KEY com sua chave privada.
5. Opcionalmente configure OPENAI_MODEL. O padrão atual no projeto é gpt-6.2-sol.
6. Publique o projeto e abra a URL HTTPS no Chrome do Android.
7. No Chrome, menu ⋮ > Adicionar à tela inicial/Instalar app.

A chave é criada no painel da OpenAI Platform. A cobrança da API é separada do ChatGPT.
Consulte a documentação oficial:
https://developers.openai.com/api/docs/quickstart
https://developers.openai.com/api/reference/overview
