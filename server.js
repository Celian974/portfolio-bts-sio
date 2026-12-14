const express = require('express');
const session = require('express-session');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const mongoSanitize = require('express-mongo-sanitize');
const flash = require('connect-flash');
const path = require('path');
const { MongoStore } = require('connect-mongo');
const { connectDB } = require('./config/database');
const { createAdmin } = require('./utils/createAdmin');
require('dotenv').config();

const server = express();

if (process.env.NODE_ENV === 'production') {
    server.set('trust proxy', 1);
}

server.use(helmet({
    contentSecurityPolicy: {
        directives: {
            defaultSrc: ["'self'"],
            scriptSrc: ["'self'"],
            styleSrc: [
                "'self'",
                "https://fonts.googleapis.com",
                "https://cdnjs.cloudflare.com",
            ],
            fontSrc: [
                "'self'",
                "https://fonts.gstatic.com",
                "https://cdnjs.cloudflare.com",
            ],
            imgSrc: [
                "'self'",
                "data:",
                "https:"
            ],
            connectSrc: ["'self'"],
            objectSrc: ["'none'"],
            frameAncestors: ["'none'"],
            upgradeInsecureRequests: process.env.NODE_ENV === 'production' ? [] : null,
        },
    },
    crossOriginEmbedderPolicy: false,
}));

server.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 100 }));
server.use(express.json({ limit: '10kb' }));
server.use(express.urlencoded({ extended: false, limit: '10kb' }));
server.use(function(req, res, next) {
    if (req.body) {
        mongoSanitize(req.body);
    }

    if (req.params) {
        mongoSanitize(req.params);
    }

    if (req.query) {
        mongoSanitize(req.query);
    }
    next();
});
server.use(express.static(path.join(__dirname, 'public')));
server.use(session({
    secret: process.env.SESSION_SECRET,
    name: 'sid',
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({
        mongoUrl: process.env.MONGO_URI
    }),
    cookie: {
        secure: process.env.NODE_ENV === 'production',
        httpOnly: true,
        sameSite: 'strict',
        maxAge: 24 * 60 * 60 * 1000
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
    };

    try {
        res.send(health);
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

async function startServer() {
    try {
        await connectDB();
        await createAdmin();

        const EXPRESS_PORT = process.env.EXPRESS_PORT;

        server.listen(EXPRESS_PORT, function() {
            console.log(`Serveur lancé sur http://localhost:${EXPRESS_PORT}`);
        });
    } catch (error) {
        console.error('Erreur lors du lancement du serveur :', error);
        process.exit(1);
    }
}

startServer();