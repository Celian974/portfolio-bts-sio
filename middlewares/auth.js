const rateLimit = require('express-rate-limit');

function checkAuth(req, res, next)
{
    if (!req.session) {
        req.flash('error', 'Authentification requise.');
        return res.redirect('/login');
    } 
    if (!req.session.admin) {
        req.flash('error', 'Veuillez vous connecter.');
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

const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 10,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        error: 'Trop de tentatives, réessayez dans 15 minutes.'
    }
});

module.exports = {
    checkAuth,
    redirectIfAuthenticated,
    authLimiter
};