# ChatGenie 💬

<div align="center">

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)](https://react.dev)
[![Node.js](https://img.shields.io/badge/Node.js-22-339933?logo=nodedotjs)](https://nodejs.org)
[![MongoDB](https://img.shields.io/badge/MongoDB-8-47A248?logo=mongodb)](https://mongodb.com)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss)](https://tailwindcss.com)
[![Socket.io](https://img.shields.io/badge/Socket.io-Realtime-010101?logo=socket.io)](https://socket.io)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

**Real-time customer support chat platform with AI chatbot integration, ticket management, team inbox, and detailed satisfaction analytics.**

[Live Demo](https://chatgenie-demo.vercel.app) · [Report Bug](https://github.com/momohbk/chatgenie/issues) · [Request Feature](https://github.com/momohbk/chatgenie/issues)

</div>

---

## ✨ Key Features

- **Live Chat** — Real-time messaging with typing indicators, read receipts, and file sharing
- **AI Chatbot** — GPT-powered bot for instant responses to common queries and ticket triage
- **Ticket System** — Auto-convert chats to tickets with priority levels and SLA tracking
- **Team Inbox** — Shared inbox with assignment, collision detection, and internal notes
- **Satisfaction Analytics** — CSAT and NPS surveys with trend analysis and reporting
- **Multi-channel** — Widget, mobile SDK, WhatsApp, and Messenger integration

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 19, Tailwind CSS, Socket.io Client |
| **Backend** | Node.js, Express, Socket.io |
| **Database** | MongoDB, Redis (pub/sub) |
| **AI** | OpenAI GPT API, LangChain |
| **Notifications** | Firebase Cloud Messaging, SendGrid |

## 🚀 Installation

```bash
# Frontend
cd frontend && npm install && npm run dev

# Backend
cd backend && npm install && cp .env.example .env && npm run dev
```

## 📄 License

MIT © 2026 Mohamed Boukahel
