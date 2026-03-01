# Cryptographic Contract Execution Engine (CCEE) Demo

This repository contains a **demo simulation** of a Cryptographic Contract Execution Engine (CCEE) for enforcing B2B contracts automatically. The system demonstrates how payment obligations can be cryptographically committed, time-locked, and executed without manual intervention.

---

## Features

- Create contracts with **payer, payee, amount, and due date**.
- Automatic execution simulation for **Committed → Executed/Breached** status.
- Cryptographic **breach proof** generated for every failed contract.
- Professional, readable dashboard for quick overview.
- Fully **frontend + backend** simulation, deployable locally or on Vercel.

---

## Tech Stack

- **Frontend**: HTML, CSS, Vanilla JS
- **Backend**: Node.js, Express.js, Node-Cron
- **Crypto**: SHA-256 hashes (built-in Node.js `crypto` module)
- **Hosting**: Vercel (frontend + serverless API)
- **Package Management**: npm

---

## Getting Started (Local)

1. **Clone the repository:**

```bash
git clone https://github.com/your-username/ccee-demo.git
cd ccee-demo
