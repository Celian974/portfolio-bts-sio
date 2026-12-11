const Project = require("../models/Project");

async function addProject(req, res)
{
    try {
        const {
            name,
            context,
            technologies,
            start_date,
            end_date
        } = req.body;

        if (!name || !context || !technologies || !start_date) {
            req.flash('error', 'Veuillez remplir les champs obligatoires.');
            return res.redirect('/admin/dashboard/add-project');
        }

        const existingProject = await Project.findOne({name});

        if (existingProject) {
            req.flash('error', 'Ce project existe déjà.');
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

module.exports = {
    addProject
}