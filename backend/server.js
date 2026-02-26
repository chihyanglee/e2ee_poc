const express = require('express');
const fs = require('fs');
const bodyParser = require('body-parser');
const cryptoUtil = require('./crypto');
const cors = require('cors');

const app = express();
const PORT = 3001;

let aesKey = null;

app.use(cors());
app.use(bodyParser.json({ limit: '1mb' }));

// 1. Provide RSA public key
app.get('/public-key', (req, res) => {
  const publicKey = fs.readFileSync('./keys/public.pem', 'utf8');
  res.json({ publicKey });
});

// 2. Receive AES key encrypted with RSA
app.post('/aes-key', (req, res) => {
  try {
    const encrypted = Buffer.from(req.body.encryptedKey, 'base64');
    const decrypted = cryptoUtil.decryptWithPrivateKey(encrypted);
    aesKey = decrypted; // store for current session
    res.json({ status: 'AES key received and decrypted.' });
  } catch (e) {
    res.status(500).json({ error: 'Failed to decrypt AES key' });
  }
});

// 3. Receive and respond with AES-encrypted messages
app.post('/secure-message', (req, res) => {
  try {
    const { data, iv } = req.body;
    const decryptedText = cryptoUtil.decryptAES(data, aesKey, iv);
    console.log('[Backend] Received:', decryptedText);

    const responseText = `✅ Server got your message: "${decryptedText}"`;
    const { encrypted, iv: responseIv } = cryptoUtil.encryptAES(responseText, aesKey);
    res.json({ data: encrypted, iv: responseIv });
  } catch (e) {
    res.status(500).json({ error: 'Failed to process secure message' });
  }
});

app.listen(PORT, () => {
  console.log(`🔐 Backend running at http://localhost:${PORT}`);
});
