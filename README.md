# 🚀 Lexi Async PoC

Simulação de processamento assíncrono de mensagens para evitar timeout em webhooks integrados a serviços de mensageria (ex: WhatsApp).

---

## 🧩 Contexto

A plataforma da Arbitralis utiliza um agente de IA (Lexi) para conduzir negociações via WhatsApp.
O fluxo atual é síncrono: o webhook aguarda a resposta do LLM dentro da mesma requisição HTTP.

Com o aumento de volume e latência do LLM, isso causa:

* ⏱️ Timeout na API da Meta
* ❌ Perda de mensagens
* 📉 Queda na confiança do usuário

---

## 🎯 Objetivo

Demonstrar uma abordagem **não-bloqueante**, desacoplando o processamento do LLM do ciclo HTTP do webhook.

---

## 🧠 Arquitetura da Solução

Webhook → Fila em memória → Worker assíncrono → LLM (simulado) → Resposta (mock)

### Fluxo:

1. O webhook recebe a mensagem
2. A requisição responde imediatamente (HTTP 200)
3. A mensagem é adicionada a uma fila em memória
4. Um worker processa a fila de forma assíncrona
5. O LLM é simulado com delay e falhas
6. A resposta é "enviada" via log (mock de integração)

---

## 🛠️ Tecnologias

* Node.js
* Express
* TypeScript
* Jest (testes)
* Supertest

---

## ▶️ Como rodar o projeto

### 1. Instalar dependências

```bash
npm install
```

### 2. Rodar em modo desenvolvimento

```bash
npm run dev
```

Servidor disponível em:

```
http://localhost:3000
```

---

## 📡 Endpoint

### POST `/webhook`

#### Exemplo de payload:

```json
{
  "userId": "123",
  "messageId": "msg-1",
  "content": "Oi, quero negociar"
}
```

#### Resposta:

```json
{
  "status": "accepted"
}
```

---

## 🧪 Testes

```bash
npm test
```

Cobertura inclui:

* Recebimento do webhook
* Resposta imediata da API
* Simulação de sucesso e falha do LLM

---

## ⚙️ Comportamento Assíncrono

* O webhook responde imediatamente
* O processamento ocorre em background
* O LLM pode:

  * Demorar (delay aleatório)
  * Falhar (simulação de erro)
* A resposta final é logada como mock de envio ao usuário

---

## 🔐 Boas práticas adotadas

* Evita logging de dados sensíveis (PII)
* Desacoplamento entre HTTP e processamento
* Simulação de falhas para resiliência
* Estrutura modular e simples

---

## ⚠️ Limitações da PoC

Por ser uma prova de conceito, algumas decisões foram simplificadas:

* Fila em memória (não persistente)
* Sem retry com backoff
* Sem Dead Letter Queue (DLQ)
* Sem observabilidade estruturada
* Sem integração real com API de mensagens

---

## 🚀 Melhorias futuras

Em um ambiente de produção, seria recomendado:

* Redis + BullMQ ou AWS SQS
* Retry com exponential backoff
* Dead Letter Queue (DLQ)
* Logs estruturados (ex: pino, Winston)
* Monitoramento (Prometheus, Grafana)
* Separação de worker em serviço independente
* Idempotência para evitar duplicação de mensagens

---

## 📌 Conclusão

A solução demonstra como desacoplar um fluxo síncrono crítico, eliminando problemas de timeout e aumentando a resiliência do sistema frente a dependências externas lentas (como LLMs).

---

## 🏁 Challenge

This is a challenge by https://coodesh.com/
