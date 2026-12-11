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

module.exports = {checkAuth};