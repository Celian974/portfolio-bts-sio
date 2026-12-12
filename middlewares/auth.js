function checkAuth(req, res, next)
{
    if (!req.session) {
        req.flash('error', 'Authentification requise.');
        return res.redirect('/login');
    } 
    if (!req.session.admin) {
        req.flash('error', 'Veuillez vous connecter en tant qu\'administrateur.');
        return res.redirect('/login');
    }
    next();
}

function redirectIfAuthenticated(req, res, next)
{
    if (req.session && req.session.admin) {
        return res.redirect('/admin/dashboard');
    }

    next();
}

module.exports = {
    checkAuth,
    redirectIfAuthenticated
};