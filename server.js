const express = require('express');
const session = require('express-session');
const flash = require('connect-flash');
const path = require('path');
const {MongoStore} = require('connect-mongo');
const {connectDB} = require('./config/database');
const {createAdmin} = require('./utils/createAdmin');
require('dotenv').config();

const server = express();

server.use(express.static(path.join(__dirname, 'public')));
server.use(express.json());
server.use(express.urlencoded({extended: false}));
server.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({
        mongoUrl: process.env.MONGO_URI
    }),
    cookie: {
        secure: process.env.NODE_ENV === 'production',
        httpOnly: true,
        sameSite: 'strict',
        maxAge: 15 * 60 * 1000
    }
}));
server.use(flash());
server.use(function(req, res, next) {
    res.locals.error = req.flash('error');
    res.locals.success = req.flash('success');
    next();
});
server.set('view engine', 'ejs');
server.set('views', path.join(__dirname, 'views'));

server.get('/', function(req, res) {
    res.status(200).json('ok');
});

server.get('/health', async function(req, res) {
    
    const health = {
        uptime: process.uptime(),
        status: 'OK',
        timestamp: new Date(Date.now()).toLocaleTimeString('fr-FR')
    }
    
    try {
        res.send(health)
    } catch (error) {
        health.status = error;
        res.status(503).send();
    }
});

const authRoutes = require('./routes/authRoutes');
server.use(authRoutes);

const projectRoutes = require('./routes/projectRoutes');
server.use(projectRoutes);

const renderRoutes = require('./routes/renderRoutes');
server.use(renderRoutes);

server.use(function(req, res) {
    return res.status(404).send('<h1>Erreur 404</h1>');
});

async function startServer()
{
    try {
        await connectDB();

        await createAdmin();

        const EXPRESS_PORT = process.env.EXPRESS_PORT;
        
        server.listen(EXPRESS_PORT, function() {
            console.log(`Serveur lancé sur http://localhost:${EXPRESS_PORT}`);
        });

    } catch (error) {
        console.error('Erreur lors du lancement du server :', error);
        process.exit(1);
    }
}

startServer();