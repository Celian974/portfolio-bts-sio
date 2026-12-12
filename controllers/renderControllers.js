const mongoose = require('mongoose');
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

async function renderModifyProject(req, res)
{
    try {
        const projectId = req.params.id;

        if (!mongoose.Types.ObjectId.isValid(projectId)) {
            req.flash('error', 'Le format d\'identifiant est invalide.');
            return res.redirect('/admin/dashboard');
        }

        const project = await Project.findById(projectId);

        return res.render('private/modifyProject', {
            pageTitle: 'Modifier le projet',
            project
        });
    } catch (error) {
        console.error('Erreur lors de l\'affichage du formulaire de modification :', error);
        return res.status(500).send('Erreur lors de l\'affichage du formulaire de modification.');
    }
}

function renderLogin(req, res)
{
    return res.render('public/login', {
        pageTitle: 'Connexion'
    });
}

async function renderProjects(req, res)
{
    try {
        const projects = await Project.find().sort({start_date: 1});

        return res.render('public/projects', {
            pageTitle: 'Mes projets',
            projects
        });
    } catch (error) {
        console.error('Erreur lors de l\'affichage des projets :', error);
        return res.status(500).send('Erreur lors de l\'affichage des projets.');
    }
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
    renderModifyProject,
    renderLogin,
    renderProjects,
    renderSkills
}