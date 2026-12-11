const Project = require("../models/Project");

async function renderDashboard(req, res)
{
    try {
        const projects = await Project.find().sort({start_date: 1});

        return res.render('private/dashboard', {
            pageTitle: 'Tableau de bord',
            projects
        });
    } catch (error) {
        console.error('Erreur lors de l\'affichage du tableau de bord :', error);
        return res.status(500).send('Erreur lors de l\'affichage du tableau de bord');
    }
}

function renderAddProject(req, res)
{
    return res.render('private/addProject', {
        pageTitle: 'Ajouter un projet'
    });
}

function renderLogin(req, res)
{
    return res.render('public/login', {
        pageTitle: 'Connexion'
    });
}

function renderSkills(req, res)
{
    return res.render('public/skills', {
        pageTitle: 'Mes compétences'
    });
}

module.exports = {
    renderDashboard,
    renderAddProject,
    renderLogin,
    renderSkills
}