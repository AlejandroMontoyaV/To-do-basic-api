// chp2/server.js
const express = require('express');
const app = express();
const PORT = 3000;


// Probar con un client emulator
let data = ["James"]

//Middleware para parsear JSON bodies
app.use(express.json());


// Gestionar peticiones GET a la raiz
// Atributos: ruta(endpoint), callback function

// WEB ENDPOINT
// La callback function tiene 2 parametros req y res
app.get('/', (req, res) =>{
    console.log('Peticion recibida en /', req.method);
    // Asi se responde al que hizo la peticion
    //res.send('Hola, este es mi primer servidor con Express');
    res.send(`
      <body style="background-color: #f0f0f0; font-family: Arial, sans-serif; text-align: center; padding: 50px;">
        <h1>Bienvenido a mi servidor con Express</h1>
        <p>${JSON.stringify(data)}</p>
        <a href="/dashboard" style="display: inline-block; margin-top: 20px; padding: 10px 20px; background-color: #007BFF; color: white; text-decoration: none; border-radius: 5px;">Ir al Dashboard</a>
      </body>
      `)
});

// Gestionar peticiones GET a /dashboard
app.get('/dashboard', (req, res) =>{
    console.log('Peticion recibida en /dashboard', req.method);
    res.sendFile(__dirname + '/index.html');
    
});

//----------------------------------------------------------
// API ENDPOINT
app.get('/api/data', (req, res) => {
    console.log('Peticion recibida en /api/data', req.method);
    res.send(data);
});

app.post('/api/data', (req, res) => {
    console.log('Peticion POST recibida en /api/data', req.method);
    const newData = req.body; // Suponiendo que el body-parser está configurado
    console.log('Datos recibidos:', newData);
    data.push(newData.name);
    res.sendStatus(201); // Created
});

app.delete('/api/data', (req, res) => {
    console.log('Peticion DELETE recibida en /api/data', req.method);
    const nameToDelete = req.body.name;
    data = data.filter(name => name !== nameToDelete);
    res.sendStatus(200); // OK
});

// Con esto se prende, hay que asignarle un puerto
// Se le puede pasar una callback function
app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
