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
            console.error('Veuillez remplir les champs obligatoires.');
            req.flash('error', 'Veuillez remplir les champs obligatoires.');
            return res.redirect('/login');
        }

        const admin = await Admin.findOne({username});

        if (!admin) {
            console.error('Identifiants incorrects.');
            req.flash('error', 'Identifiants incorrects.');
            return res.redirect('/login');
        }

        const passwordMatch = await bcrypt.compare(password, admin.password);

        if (!passwordMatch) {
            console.error('Identifiants incorrects.');
            req.flash('error', 'Identifiants incorrects.');
            return res.redirect('/login');
        }

        req.session.admin = {
            id: admin._id,
            username: admin.username
        }

        return req.session.save(function(error) {
            if (error) {
                console.error('Erreur lors de la sauvegarde de la session :', error);
                req.flash('error', 'Erreur technique lors de la connexion.');
                return res.redirect('/login');
            }
            return res.redirect('/admin/dashboard');
        });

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
            res.clearCookie('sid', {path: '/'});
            return res.redirect('/login');
        } 
    });
}

module.exports = {
    login,
    logout
};