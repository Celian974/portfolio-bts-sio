const Admin = require('../models/Admin');

async function createAdmin()
{
    try {
        const ADMIN_USERNAME = process.env.ADMIN_USERNAME;
        const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;

        const existingAdmin = await Admin.findOne({
            username: ADMIN_USERNAME
        });

        if (existingAdmin) {
            console.log(`Compte administrateur déjà créé : ${existingAdmin.username}`);
            return;
        }

        const admin = await Admin.create({
            username: ADMIN_USERNAME,
            password: ADMIN_PASSWORD
        });
        
        console.log(`Compte administrateur créé : ${admin.username}`);
        return;

    } catch (error) {
        console.error('Erreur lors de la création du compte administrateur :', error);
        return;
    }
}

module.exports = {createAdmin};