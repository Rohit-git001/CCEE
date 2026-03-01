# Cryptographic Contract Execution Engine (CCEE) Demo

A **demo simulation** of the CCEE, showing how B2B contracts can be **cryptographically committed, time-locked, and automatically executed** without manual intervention. Breach proofs are generated for contracts that fail.

**Live Demo:** [https://ccee.vercel.app](https://ccee.vercel.app)

## Features

- Create contracts with **payer, payee, amount, and due date**  
- Dashboard shows **Committed → Executed / Breached** status in real time  
- Cryptographic **breach proof** for failed contracts  
- Professional, practical interface suitable for B2B demos  

## Tech Stack

- **Frontend:** HTML, CSS, Vanilla JS  
- **Backend:** Node.js, Express.js, Node-Cron  
- **Crypto:** SHA-256 hashes (Node.js `crypto` module)  
- **Hosting:** Vercel  

## Notes

- Demo uses **in-memory storage**, resets on page reload.  
- Due dates in format: `YYYY-MM-DD HH:MM`, use near-future times to test execution/breach.  
- Breach proofs are **SHA-256 hashes** of the contract + timestamp.  
