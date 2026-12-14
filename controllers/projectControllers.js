const mongoose = require('mongoose');
const Project = require("../models/Project");

async function addProject(req, res)
{
    try {
        const {
            name,
            context,
            summary,
            description,
            technologies,
            start_date,
            end_date
        } = req.body;

        if (!name || !context || !summary || !description || !technologies || !start_date) {
            req.flash('error', 'Veuillez remplir les champs obligatoires.');
            return res.redirect('/admin/dashboard/add-project');
        }

        const existingProject = await Project.findOne({name});

        if (existingProject) {
            req.flash('error', 'Ce projet existe déjà.');
            return res.redirect('/admin/dashboard/add-project');
        }

        const formattedTechnologies = technologies
        .split(',')
        .map(function(technology) {
            return technology.trim();
        })
        .filter(function(technology) {
            return technology !== '';
        });

        await Project.create({
            name: name.trim(),
            context: context.trim(),
            summary: summary.trim(),
            description: description.trim(),
            technologies: formattedTechnologies,
            start_date: start_date,
            end_date: end_date || null
        });

        req.flash('success', 'Projet ajouté avec succès.');
        return res.redirect('/admin/dashboard');

    } catch (error) {
        console.error('Erreur lors de l\'ajout du projet :', error);
        return res.status(500).send('Erreur lors de l\'ajout du projet.');
    }
}

async function deleteProject(req, res)
{
    try {
        const projectId = req.params.id;

        if (!mongoose.Types.ObjectId.isValid(projectId)) {
            req.flash('error', 'Le format d\'identifiant est invalide.');
            return res.redirect('/admin/dashboard');
        }

        const deletedProject = await Project.findByIdAndDelete(projectId);

        if (!deletedProject) {
            req.flash('error', 'Projet non trouvé.');
            return res.redirect('/admin/dashboard');
        }

        req.flash('success', 'Projet supprimé avec succès.');
        return res.redirect('/admin/dashboard');
    } catch (error) {
        console.error('Erreur lors de la suppression du projet :', error);
        req.flash('error', 'Erreur lors de la suppresion du projet.');
        return res.redirect('/admin/dashboard');
    }
}

async function modifyProject(req, res)
{
    try {
        const projectId = req.params.id;

        if (!mongoose.Types.ObjectId.isValid(projectId)) {
            req.flash('error', 'Le format d\'identifiant est invalide.');
            return res.redirect('/admin/dashboard');
        }

        const {
            name,
            context,
            summary,
            description,
            technologies,
            start_date,
            end_date
        } = req.body;

        if (!name || !context || !summary || !description || !technologies || !start_date) {
            req.flash('error', 'Veuillez remplir les champs obligatoires.');
            return res.redirect(`/admin/dashboard/modify-project/${projectId}`);
        }

        const formattedTechnologies = technologies
        .split(',')
        .map(function(technology) {
            return technology.trim();
        })
        .filter(function(technology) {
            return technology !== '';
        });

        const modifiedProject = await Project.findByIdAndUpdate(projectId, {
            name: name.trim(),
            context: context.trim(),
            summary: summary.trim(),
            description: description.trim(),
            technologies: formattedTechnologies,
            start_date: start_date,
            end_date: end_date || null 
        });

        if (!modifiedProject) {
            req.flash('error', 'Projet non trouvé.');
            return res.redirect('/admin/dashboard');
        }

        req.flash('success', 'Projet modifié avec succès.');
        return res.redirect('/admin/dashboard');
    } catch (error) {
        console.error('Erreur lors de la modification du projet :', error);
        req.flash('error', 'Erreur lors de la modification du projet');
        return res.redirect('/admin/dashboard');
    }
}

module.exports = {
    addProject,
    deleteProject,
    modifyProject
}