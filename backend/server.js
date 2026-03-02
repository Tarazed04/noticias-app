const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());

const noticias = [
  {
    id: 1,
    titulo: "Noticia con imagen y texto",
    texto: "Este es el contenido de la noticia.",
    imagen: "https://via.placeholder.com/300"
  },
  {
    id: 2,
    titulo: "Noticia solo texto",
    texto: "Solo tiene texto."
  },
  {
    id: 3,
    titulo: "Noticia solo imagen",
    imagen: "https://via.placeholder.com/300"
  }
];

app.get('/api/noticias', (req, res) => {
  res.json(noticias);
});

app.listen(3001, () => {
  console.log('Servidor corriendo en puerto 3001');
});