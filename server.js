const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

let database = {
  contacts: [],
  rappels: []
};

app.post('/api/contacts', (req, res) => {
  const { action, data } = req.body;
  if (action === 'save') {
    database.contacts = data;
    res.json({ success: true });
  } else if (action === 'get') {
    res.json({ contacts: database.contacts });
  }
});

app.post('/api/rappels', (req, res) => {
  const { action, data } = req.body;
  if (action === 'save') {
    database.rappels = data;
    res.json({ success: true });
  } else if (action === 'get') {
    res.json({ rappels: database.rappels });
  }
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('Serveur lancé'));
