const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const Admin = require('../models/Admin');

async function login(req, res)
{
    try {
        const {
            username,
            password
        } = req.body;

        if (!username || !password) {
            return res.status(400).json('Veuillez remplir les champs obligatoires.');
        }

        const admin = await Admin.findOne({username});

        if (!admin) {
            return res.status(400).json('Identifiants incorrects.');
        }

        const passwordMatch = await bcrypt.compare(password, admin.password);

        if (!passwordMatch) {
            return res.status(400).json('Identifiants incorrects.');
        }
        
        return res.status(200).send(`Bienvenue ${admin.username}`);

    } catch (error) {
        console.error('Erreur lors de la connexion :', error);
        return res.status(500).json({
            error: 'Erreur lors de la connexion',
            details: error.message
        });
    }
}

module.exports = {login};