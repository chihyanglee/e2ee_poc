import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {
  generateAESKey, exportAESKey, encryptAES, decryptAES,
  arrayBufferToBase64, base64ToArrayBuffer
} from './cryptoHelper';

function App() {
  const [publicKey, setPublicKey] = useState('');
  const [aesKey, setAesKey] = useState(null);
  const [input, setInput] = useState('');
  const [response, setResponse] = useState('');

  useEffect(() => {
    // 1. Get public RSA key from backend
    axios.get('http://localhost:3001/public-key').then(res => {
      setPublicKey(res.data.publicKey);
    });
  }, []);

  const sendMessage = async () => {
    // 2. Generate AES key (only once)
    const key = await generateAESKey();
    setAesKey(key);
    const rawKey = await exportAESKey(key);

    // 3. Encrypt AES key with RSA
    const importedKey = await window.crypto.subtle.importKey(
      'spki',
      convertPemToBinary(publicKey),
      { name: 'RSA-OAEP', hash: 'SHA-256' },
      false,
      ['encrypt']
    );

    const encryptedKey = await crypto.subtle.encrypt(
      { name: 'RSA-OAEP' },
      importedKey,
      rawKey
    );

    await axios.post('http://localhost:3001/aes-key', {
      encryptedKey: arrayBufferToBase64(encryptedKey),
    });

    // 4. Encrypt user message with AES
    const { data, iv } = await encryptAES(input, key);

    const res = await axios.post('http://localhost:3001/secure-message', {
      data,
      iv,
    });

    const reply = await decryptAES(res.data.data, key, res.data.iv);
    setResponse(reply);
  };

  return (
    <div style={{ padding: '2rem' }}>
      <h2>🔐 End-to-End Encrypted PoC</h2>
      <textarea
        rows={4}
        cols={50}
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter your secret message"
      />
      <br />
      <button onClick={sendMessage}>Send Secure Message</button>
      <div style={{ marginTop: '1rem' }}>
        <strong>Server Response:</strong>
        <div>{response}</div>
      </div>
    </div>
  );
}

// Convert PEM to ArrayBuffer (for importKey)
function convertPemToBinary(pem) {
  const b64 = pem.replace(/-----[^-]+-----/g, '').replace(/\s+/g, '');
  const binaryDer = atob(b64);
  const binary = new Uint8Array(binaryDer.length);
  for (let i = 0; i < binary.length; i++) {
    binary[i] = binaryDer.charCodeAt(i);
  }
  return binary.buffer;
}

export default App;
