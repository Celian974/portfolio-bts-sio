async function renderDashboard(req, res)
{
    try {
        return res.render('private/dashboard', {
            pageTitle: 'Tableau de bord'
        });
    } catch (error) {
        console.error('Erreur lors de l\'affichage du tableau de bord :', error);
        return res.status(500).send('Erreur lors de l\'affichage du tableau de bord');
    }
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
    renderLogin,
    renderSkills
}