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

        req.session.admin = {
            id: admin._id,
            username: admin.username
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

function logout(req, res)
{
    return req.session.destroy(function(error) {
        if (error) {
            console.error('Erreur lors de la déconnexion :', error);
            return res.status(500).send('Erreur lors de la déconnexion');
        } else {
            res.clearCookie('connect.sid');
            return res.send('Déconnecté');
        } 
    });
}

module.exports = {
    login,
    logout
};