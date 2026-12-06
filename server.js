const express = require('express');
require('dotenv').config();

const server = express();

server.get('/', function(req, res) {
    res.status(200).json('ok');
});

function startServer()
{
    try {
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