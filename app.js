const express = require('express');
const app = express();
const PORT = 3000;

// Middleware para parsear JSON (útil si agregas POST/PUT en el futuro)
app.use(express.json());

// Datos mock para equipos (selecciones)
const teams = [
  {
    id: 1,
    pais: 'Argentina',
    confederacion: 'Conmebol',
    vecesCampeon: 3,
    escudo: 'https://example.com/escudo-argentina.png'
  },
  {
    id: 2,
    pais: 'Brasil',
    confederacion: 'Conmebol',
    vecesCampeon: 5,
    escudo: 'https://example.com/escudo-brasil.png'
  },
  {
    id: 3,
    pais: 'México',
    confederacion: 'Concacaf',
    vecesCampeon: 0,
    escudo: 'https://example.com/escudo-mexico.png'
  },
  {
    id: 4,
    pais: 'Alemania',
    confederacion: 'UEFA',
    vecesCampeon: 4,
    escudo: 'https://example.com/escudo-alemania.png'
  }
];

// Datos mock para jugadores
const players = [
  {
    id: 1,
    nombre: 'Lionel Messi',
    edad: 36,
    equipoId: 1, // Argentina
    urlImagen: 'https://example.com/messi.png',
    dribling: 95,
    velocidad: 88,
    regate: 96,
    pase: 92,
    tiro: 94,
    defensa: 40
  },
  {
    id: 2,
    nombre: 'Neymar Jr.',
    edad: 31,
    equipoId: 2, // Brasil
    urlImagen: 'https://example.com/neymar.png',
    dribling: 96,
    velocidad: 92,
    regate: 97,
    pase: 88,
    tiro: 85,
    defensa: 35
  },
  {
    id: 3,
    nombre: 'Hirving Lozano',
    edad: 28,
    equipoId: 3, // México
    urlImagen: 'https://example.com/lozano.png',
    dribling: 85,
    velocidad: 90,
    regate: 88,
    pase: 78,
    tiro: 82,
    defensa: 45
  },
  {
    id: 4,
    nombre: 'Manuel Neuer',
    edad: 37,
    equipoId: 4, // Alemania
    urlImagen: 'https://example.com/neuer.png',
    dribling: 50,
    velocidad: 60,
    regate: 55,
    pase: 70,
    tiro: 40,
    defensa: 95
  }
];

// Ruta para listar todas las selecciones
app.get('/teams', (req, res) => {
  res.json(teams);
});

// Ruta para ver una selección en detalle
app.get('/teams/:id', (req, res) => {
  const teamId = parseInt(req.params.id);
  const team = teams.find(t => t.id === teamId);
  if (!team) {
    return res.status(404).json({ error: 'Selección no encontrada' });
  }
  res.json(team);
});

// Ruta para listar todos los jugadores de un equipo
app.get('/teams/:teamId/players', (req, res) => {
  const teamId = parseInt(req.params.teamId);
  const teamPlayers = players.filter(p => p.equipoId === teamId);
  if (teamPlayers.length === 0) {
    return res.status(404).json({ error: 'No se encontraron jugadores para esta selección' });
  }
  res.json(teamPlayers);
});

// Ruta para ver un jugador en detalle
app.get('/players/:id', (req, res) => {
  const playerId = parseInt(req.params.id);
  const player = players.find(p => p.id === playerId);
  if (!player) {
    return res.status(404).json({ error: 'Jugador no encontrado' });
  }
  res.json(player);
});

// Iniciar el servidor
app.listen(PORT, () => {
  console.log(`API del álbum Panini corriendo en http://localhost:${PORT}`);
});