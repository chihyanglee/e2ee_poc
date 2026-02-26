# End-to-End Encryption Demo

This project demonstrates a secure end-to-end encryption implementation using a React frontend and Node.js backend. The application showcases secure communication between client and server using a hybrid encryption system combining RSA and AES encryption.

## Project Overview

The application implements a secure messaging system where:

- Messages are encrypted on the client side before transmission
- A hybrid encryption system (RSA + AES) ensures secure communication
- All sensitive data is encrypted end-to-end
- Keys are managed securely between client and server

## Project Structure

```
.
├── backend/           # Node.js backend server
│   ├── server.js     # Express server implementation
│   ├── crypto.js     # Encryption/decryption utilities
│   ├── keys/         # Directory for storing encryption keys
│   └── package.json  # Backend dependencies
└── frontend/         # React frontend application
    ├── src/
    │   ├── App.jsx         # Main application component
    │   ├── cryptoHelper.js # Frontend encryption utilities
    │   ├── main.jsx        # Application entry point
    │   ├── App.css         # Main component styles
    │   ├── index.css       # Global styles
    │   └── assets/         # Static assets
    ├── public/             # Public static files
    └── package.json        # Frontend dependencies
```

## Prerequisites

- Node.js (v14 or higher)
- pnpm (v10 or higher)

## Setup and Running

### Backend Setup

1. Navigate to the backend directory:

   ```bash
   cd backend
   ```

2. Install dependencies:

   ```bash
   pnpm install
   ```

3. Start the server:
   ```bash
   node server.js
   ```

The backend server will run on `http://localhost:3001` by default.

### Frontend Setup

1. Navigate to the frontend directory:

   ```bash
   cd frontend
   ```

2. Install dependencies:

   ```bash
   pnpm install
   ```

3. Start the development server:
   ```bash
   pnpm dev
   ```

The frontend application will be available at `http://localhost:5173` by default.

## Encryption Implementation

The application uses a hybrid encryption system:

### RSA Encryption

- Used for secure key exchange
- Server's public key is used to encrypt the AES key
- Private keys are stored securely on the server

### AES Encryption

- Used for message encryption
- CBC mode with 256-bit keys
- Random IV for each message
- All encryption/decryption performed client-side

## API Endpoints

### Backend Endpoints

```javascript
// Get server's public key
GET http://localhost:3001/public-key

// Send encrypted AES key
POST http://localhost:3001/aes-key
{
  encryptedKey: string // Base64 encoded RSA-encrypted AES key
}

// Send encrypted message
POST http://localhost:3001/secure-message
{
  data: string,  // Base64 encoded AES-encrypted message
  iv: string     // Base64 encoded initialization vector
}
```

## Security Features

- End-to-end encryption
- Client-side encryption
- Secure key exchange
- No plain text storage
- Input validation and sanitization
- CORS enabled for secure cross-origin requests
- HTTPS support in production

## Development

### Frontend Development

- React components with hooks
- Vite for fast development
- Web Crypto API for encryption
- Axios for API communication

### Backend Development

- Express server with modular architecture
- Separate crypto utilities
- Environment variables for configuration
- Secure key storage

## Testing

1. Start both servers:

   ```bash
   # Terminal 1 (Backend)
   cd backend && node server.js

   # Terminal 2 (Frontend)
   cd frontend && pnpm run dev
   ```

2. Open the application in a browser
3. Enter a message and click "Send Secure Message"
4. Verify the encrypted communication in browser dev tools

## Security Best Practices

1. Never expose private keys
2. Validate all input data
3. Use HTTPS in production
4. Implement rate limiting
5. Regular security audits
6. Secure key storage
7. Input sanitization
8. CORS configuration

## License

ISC
