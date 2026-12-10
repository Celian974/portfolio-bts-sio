const express = require('express');
const { connectDB } = require('./config/database');
require('dotenv').config();

const server = express();

server.get('/', function(req, res) {
    res.status(200).json('ok');
});

server.get('/health', async function(req, res) {
    
    const health = {
        uptime: process.uptime(),
        status: 'OK',
        timestamp: new Date(Date.now()).toLocaleTimeString('fr-FR')
    }
    
    try {
        res.send(health)
    } catch (error) {
        health.status = error;
        res.status(503).send();
    }
});

server.use(function(req, res) {
    return res.status(404).send('<h1>Erreur 404</h1>');
});

async function startServer()
{
    try {
        await connectDB();
        const EXPRESS_PORT = process.env.EXPRESS_PORT;
        server.listen(EXPRESS_PORT, function() {
            console.log(`Serveur lancé sur http://localhost:${EXPRESS_PORT}`);
        });
    } catch (error) {
        console.error('Erreur lors du lancement du server :', error);
        process.exit(1);
    }
}

startServer();