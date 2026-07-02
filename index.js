const express = require('express');
const { requireAuth, signToken } = require('./middleware/login');

const app = express();
app.use(express.json());

// Demo in-memory user (DO NOT use in production)
const DEMO_USER = { id: 1, username: 'demo', password: 'password' };

// Public route: login -> returns JWT
app.post('/login', (req, res) => {
  const { username, password } = req.body || {};
  if (!username || !password) return res.status(400).json({ error: 'username and password required' });

  if (username === DEMO_USER.username && password === DEMO_USER.password) {
    const token = signToken({ id: DEMO_USER.id, username: DEMO_USER.username }, { expiresIn: '1h' });
    return res.json({ token });
  }

  return res.status(401).json({ error: 'Invalid credentials' });
});

// Compatibility endpoint: /evaluation-service/auth
// Accepts fields like email, name, clientID, clientSecret, rollNo, accessCode
// Returns token in the shape: { token_type: 'Bearer', access_token: '...', expires_in: seconds }
app.post('/evaluation-service/auth', (req, res) => {
  const { email, name, clientID, clientSecret, rollNo, accessCode } = req.body || {};

  // Basic validation - ensure required fields exist
  if (!email || !clientID || !clientSecret) {
    return res.status(400).json({ error: 'email, clientID and clientSecret are required' });
  }

  // NOTE: Replace this validation with your real auth checks (DB, OAuth, etc.)
  // For demo, accept any clientID/clientSecret but require email to contain '@'
  if (typeof email !== 'string' || email.indexOf('@') === -1) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  // Issue token (1 hour expiry)
  const expiresInSec = 60 * 60; // 1 hour
  const token = signToken({ email, name, clientID, rollNo }, { expiresIn: `${expiresInSec}s` });

  return res.status(201).json({ token_type: 'Bearer', access_token: token, expires_in: expiresInSec });
});

// Protected route example
app.get('/protected', requireAuth, (req, res) => {
  res.json({ message: 'You accessed a protected route', user: req.user });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
