import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

const users = [{ id: 1, email: 'test@test.com', password: '123456' }];

let accessToken = null;
let refreshToken = null;

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  const user = users.find((u) => u.email === email && u.password === password);
  if (!user) return res.status(401).json({ message: 'Неверные данные' });

  accessToken = 'access-' + Date.now();
  refreshToken = 'refresh-' + Date.now();

  res.json({
    accessToken,
    refreshToken,
    user: { id: user.id, email: user.email },
  });
});

app.post('/api/auth/refresh', (req, res) => {
  const { refreshToken: rt } = req.body;
  if (!rt || rt !== refreshToken) {
    return res.status(401).json({ message: 'Invalid refresh token' });
  }
  accessToken = 'access-' + Date.now();
  refreshToken = 'refresh-' + Date.now();
  res.json({ accessToken, refreshToken });
});

app.get('/api/auth/me', (req, res) => {
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'No token' });
  }
  const token = auth.slice(7);
  if (token !== accessToken) {
    return res.status(401).json({ message: 'Invalid token' });
  }
  res.json({ id: 1, email: 'test@test.com' });
});

app.post('/api/auth/logout', (req, res) => {
  accessToken = null;
  refreshToken = null;
  res.json({ ok: true });
});

app.listen(3001, () => console.log('Mock server on http://localhost:3001'));