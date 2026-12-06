const mongoose = require('mongoose');
const {styleText} = require('node:util');

let isConnected = false;

async function connectDB()
{
    if (isConnected) {
        console.log(styleText('green', 'Utilisation de la connexion MongoDB existante.'));
    }

    try {
        const MONGO_URI = process.env.MONGO_URI;

        if (!MONGO_URI) {
            throw new Error('La variable d\'environnement MONGO_URI est manquante.');
        }

        mongoose.connection.on('connected', function() {
            isConnected = true;
            console.log(`MongoDB connecté : ${mongoose.connection.host}`);
        });

        mongoose.connection.on('error', function(error) {
            console.error(styleText('redBright', 'Erreur de connexion à MongoDB :'), error);
        });

        mongoose.connection.on('disconnected', function() {
            console.warn(styleText('yellowBright', 'MongoDB déconnecté.'));
        });

        process.on('SIGINT', async function() {
            await mongoose.connection.close();
            console.log(styleText('yellowBright', 'Connexion à MongoDB fermée suite à l\'arrêt de l\'application.'));
            process.exit(0);
        });

        await mongoose.connect(MONGO_URI, {
            serverSelectionTimeoutMS: 5000
        });
    } catch (error) {
        console.error(styleText('redBright', 'Échec de connexion à MongoDB :'), error);
        process.exit(1);
    }
}

module.exports = {connectDB};