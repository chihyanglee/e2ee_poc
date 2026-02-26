# Backend Server

This is the backend server implementation for the End-to-End Encryption Demo. It handles secure communication with the frontend client using asymmetric encryption.

## Overview

The backend server is built with Node.js and Express, providing a secure API for the frontend to communicate with. It implements end-to-end encryption using asymmetric encryption (RSA) to ensure secure message transmission.

## Directory Structure

```
backend/
├── server.js     # Main Express server implementation
├── crypto.js     # Encryption/decryption utilities
├── keys/         # Directory for storing encryption keys
└── package.json  # Project dependencies and scripts
```

## Dependencies

- express: ^4.21.2
- body-parser: ^2.2.0
- cors: ^2.8.5

## Generating RSA Keys

Before running the server, you need to generate RSA keys for encryption. Here's how to generate them using OpenSSL:

1. Create a `keys` directory if it doesn't exist:

   ```bash
   mkdir -p keys
   ```

2. Generate a private key:

   ```bash
   openssl genrsa -out keys/private.pem 2048
   ```

3. Generate the corresponding public key from the private key:

   ```bash
   openssl rsa -in keys/private.pem -pubout -out keys/public.pem
   ```

4. Set appropriate permissions for the private key:
   ```bash
   chmod 600 keys/private.pem
   ```

The generated keys will be:

- `keys/private.pem`: Your private key (keep this secure and never share it)
- `keys/public.pem`: Your public key (can be shared with clients)

## API Endpoints

### POST /api/encrypt

Encrypts a message using the server's public key.

Request body:

```json
{
  "message": "string"
}
```

Response:

```json
{
  "encryptedMessage": "string"
}
```

### POST /api/decrypt

Decrypts a message using the server's private key.

Request body:

```json
{
  "encryptedMessage": "string"
}
```

Response:

```json
{
  "decryptedMessage": "string"
}
```

## Encryption Implementation

The server uses RSA asymmetric encryption:

- Private keys are stored securely in the `keys/` directory
- Public keys are exchanged with the client
- All sensitive data is encrypted before transmission

## Security Features

- CORS enabled for secure cross-origin requests
- Input validation and sanitization
- Secure key storage
- No plain text storage of sensitive data

## Setup and Running

1. Install dependencies:

   ```bash
   pnpm install
   ```

2. Start the server:
   ```bash
   node server.js
   ```

The server will start on `http://localhost:3001` by default.

## Development

### Adding New Endpoints

1. Add the route handler in `server.js`
2. Implement the corresponding encryption/decryption logic in `crypto.js`
3. Test the endpoint with proper error handling

### Error Handling

The server implements proper error handling for:

- Invalid input data
- Encryption/decryption failures
- Network errors
- Invalid key formats

## Security Best Practices

1. Never expose private keys
2. Validate all input data
3. Use HTTPS in production
4. Implement rate limiting
5. Regular security audits

## Testing

To test the server endpoints, you can use tools like Postman or curl:

```bash
# Test encryption
curl -X POST http://localhost:3001/api/encrypt \
  -H "Content-Type: application/json" \
  -d '{"message": "Hello, World!"}'

# Test decryption
curl -X POST http://localhost:3001/api/decrypt \
  -H "Content-Type: application/json" \
  -d '{"encryptedMessage": "encrypted_data_here"}'
```
