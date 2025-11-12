import express from 'express';
import db from '../db.js';


const router = express.Router();
// Aquí se usaría router en vez de app, ya que es un router modular

// Ruta para obtener los todos de un usuario
router.get('/todos', (req, res) => {
    
    }
);

// Ruta para agregar un nuevo todo
router.post('/todos', (req, res) => {

    }
);

// Ruta para actualizar un todo
// Aqui se usa un parametro de ruta :id para identificar el todo a actualizar
router.put('/todos/:id', (req, res) => {   

    }
);

// Ruta para eliminar un todo
router.delete('/todos/:id', (req, res) => {

    }
);

export default router;