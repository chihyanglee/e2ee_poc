# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

End-to-end encryption proof-of-concept using hybrid RSA + AES encryption between a React frontend and Express backend. Messages are encrypted client-side with AES-256-CBC, and the AES key is exchanged via RSA-OAEP-SHA256.

## Commands

### Backend
```bash
cd backend && pnpm install       # Install dependencies
cd backend && node server.js     # Start server on :3001
```

### Frontend
```bash
cd frontend && pnpm install      # Install dependencies
cd frontend && pnpm dev          # Vite dev server on :5173
cd frontend && pnpm build        # Production build to dist/
cd frontend && pnpm lint         # ESLint
```

Both servers must be running simultaneously for the app to work.

## Architecture

### Encryption Flow
1. Frontend fetches server's RSA public key via `GET /public-key`
2. Frontend generates an AES-256 key (Web Crypto API), encrypts it with RSA, sends via `POST /aes-key`
3. Backend decrypts the AES key with its RSA private key and stores it in memory
4. Messages are exchanged via `POST /secure-message` using AES-256-CBC with a random IV per message

### Key Files
- **`backend/server.js`** - Express app with three endpoints: `/public-key`, `/aes-key`, `/secure-message`
- **`backend/crypto.js`** - Server-side crypto utilities: RSA decryption (OAEP-SHA256), AES-256-CBC encrypt/decrypt using Node.js `crypto` module
- **`frontend/src/App.jsx`** - Single React component managing the full encryption lifecycle
- **`frontend/src/cryptoHelper.js`** - Client-side crypto utilities using Web Crypto API: AES key generation/export, AES encrypt/decrypt, base64/ArrayBuffer conversions

### Data Format
All binary data (encrypted keys, ciphertext, IVs) is transmitted as base64-encoded strings over JSON. The frontend uses `ArrayBuffer`/`Uint8Array`; the backend uses Node.js `Buffer`.

### Key Storage
RSA key pair (PEM files) lives in `backend/keys/` (gitignored). The decrypted AES session key is held in a module-level variable in `server.js`.
