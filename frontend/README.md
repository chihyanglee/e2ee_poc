# Frontend Application

This is the frontend implementation of the End-to-End Encryption Demo. It provides a user interface for sending and receiving encrypted messages using a combination of RSA and AES encryption.

## Overview

The frontend is built with React and Vite, providing a modern and responsive user interface for secure message transmission. It implements client-side encryption using the Web Crypto API and communicates with the backend server through secure API endpoints.

## Directory Structure

```
frontend/
├── src/
│   ├── App.jsx         # Main application component
│   ├── cryptoHelper.js # Encryption/decryption utilities
│   ├── main.jsx        # Application entry point
│   ├── App.css         # Main component styles
│   ├── index.css       # Global styles
│   └── assets/         # Static assets
├── public/             # Public static files
└── package.json        # Project dependencies and scripts
```

## Dependencies

- react: ^19.0.0
- react-dom: ^19.0.0
- axios: ^1.8.4
- vite: Latest version

## Features

- End-to-end encryption using RSA and AES
- Real-time message encryption and decryption
- Secure key exchange with the backend
- Modern React components with hooks
- Responsive user interface

## Encryption Implementation

The frontend implements a hybrid encryption system:

1. **RSA Encryption**

   - Used for secure key exchange
   - Encrypts the AES key with the server's public key

2. **AES Encryption**
   - Used for message encryption
   - CBC mode with 256-bit keys
   - Random IV for each message

## API Integration

The frontend communicates with the backend through the following endpoints:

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

## Setup and Running

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

The application will be available at `http://localhost:5173` by default.

## Development

### Adding New Features

1. Create new components in the `src` directory
2. Import and use the encryption utilities from `cryptoHelper.js`
3. Add new API endpoints in `App.jsx`
4. Style components using CSS modules or the existing styles

### Encryption Utilities

The `cryptoHelper.js` module provides the following functions:

- `generateAESKey()`: Generates a new AES key
- `exportAESKey(key)`: Exports an AES key as raw bytes
- `encryptAES(text, key)`: Encrypts text using AES
- `decryptAES(base64, key, ivBase64)`: Decrypts AES-encrypted data
- `arrayBufferToBase64(buffer)`: Converts ArrayBuffer to base64
- `base64ToArrayBuffer(base64)`: Converts base64 to ArrayBuffer

## Security Considerations

1. All encryption is performed client-side
2. Keys are never stored in plain text
3. Each message uses a unique IV
4. Secure communication with backend using HTTPS
5. Input validation and sanitization

## Testing

The application can be tested by:

1. Starting both frontend and backend servers
2. Opening the application in a browser
3. Entering a message and clicking "Send Secure Message"
4. Verifying the encrypted communication in browser dev tools
