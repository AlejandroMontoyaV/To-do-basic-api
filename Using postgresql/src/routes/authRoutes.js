import express from 'express';
import bycrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import db from '../db.js';
import bcrypt from 'bcryptjs';

// Se establecen las rutas de autenticación
const router = express.Router();

// Aqui todo se usar con router en vez de app, ya que es un router modular

// Ruta de registro
router.post('/register', (req, res) => {
    const {username, password} =  req.body;
    console.log(username, password);

    // Encrypt the password using bcryptjs -> hashing
    const hashedPassword = bcrypt.hashSync(password, 8);
    console.log(hashedPassword);

    // Then we will save the username and hashed password to the database
    try{
        // Insert the new user into the database
        const insertUser = db.prepare('INSERT INTO users (username, password) VALUES (?, ?)');
        const result = insertUser.run(username, hashedPassword);

        // Create a first todo for the new user
        const defaultTodo = "Welcome! This is your first todo.";
        const insertTodo = db.prepare('INSERT INTO todos (user_id, task) VALUES (?, ?)');
        insertTodo.run(result.lastInsertRowid, defaultTodo);

        // Create a JWT token for the new user
        const token = jwt.sign({id: result.lastInsertRowid}, 
            process.env.JWT_SECRET, {expiresIn: '5h'});
        
        res.json({token});

    }catch(error){
        console.log(error.message)
        res.sendStatus(503);
    }

    res.send({message: 'Usuario registrado exitosamente'});
    }
);


// Ruta de login
router.post('/login', (req, res) => {
    const {username, password} =  req.body;
    }
);  


export default router;