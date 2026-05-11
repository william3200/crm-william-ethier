{
  "name": "crm-william-ethier",
  "version": "1.0.0",
  "description": "Serveur pour CRM William Ethier",
  "main": "server.js",
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  },
  "dependencies": {
    "express": "^4.18.2",
    "cors": "^2.8.5"
  }
}

// server.js - Serveur Node.js pour CRM William Ethier
// Déployer sur Render.com ou Replit.com (gratuit)

const express = require('express');
const cors = require('cors');
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Base de données en mémoire (persiste pendant que le serveur tourne)
let database = {
  contacts: [],
  rappels: []
};

// Route : Sauvegarder/récupérer les contacts
app.post('/api/contacts', (req, res) => {
  const { action, data } = req.body;
  
  if (action === 'save') {
    database.contacts = data;
    res.json({ success: true, message: 'Contacts sauvegardés' });
  } else if (action === 'get') {
    res.json({ contacts: database.contacts });
  }
});

// Route : Sauvegarder/récupérer les rappels
app.post('/api/rappels', (req, res) => {
  const { action, data } = req.body;
  
  if (action === 'save') {
    database.rappels = data;
    res.json({ success: true, message: 'Rappels sauvegardés' });
  } else if (action === 'get') {
    res.json({ rappels: database.rappels });
  }
});

// Route : Santé du serveur
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date() });
});

// Démarrer le serveur
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Serveur CRM lancé sur port ${PORT}`);
  console.log(`📡 API: http://localhost:${PORT}/api`);
});
