const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();
const postRoutes = require('./routes/post.routes');
const app = express();

app.use(express.json());
app.use('/api/posts', postRoutes); //rutas de posts
const PORT = process.env.PORT || 3000; //port

//para conectarse mongodb
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('MongoDB conectado'); //se conecto 
    app.listen(PORT, () => {
      console.log(`Servidor corriendo en puerto ${PORT}`); //servidor corre
    });
  })
  .catch((error) => {
    console.error('Error al conectar MongoDB:', error); //no se conecto
  });
