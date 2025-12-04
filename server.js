const jsonServer = require('json-server');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const path = require('path');

const server = jsonServer.create();
const router = jsonServer.router(path.join(__dirname, 'db.json'));
const middlewares = jsonServer.defaults();

const port = 3000;
const SECRET_KEY = '123456789'; // Cambia esto en producción

// Bind the router db to the app
server.db = router.db;

// Apply middlewares
server.use(middlewares);
server.use(jsonServer.bodyParser);

// CORS
server.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Headers', '*');
    res.header('Access-Control-Allow-Methods', '*');
    next();
});

// Login endpoint
server.post('/login', (req, res) => {
    const { email, password } = req.body;
    const db = router.db; // Acceder a la base de datos
    const users = db.get('users').value();

    const user = users.find(u => u.email === email);

    if (!user) {
        return res.status(401).json({ message: 'Email o contraseña incorrectos' });
    }

    // Comparar contraseñas (asumiendo que están hasheadas con bcrypt)
    const isValidPassword = bcrypt.compareSync(password, user.password);

    if (!isValidPassword) {
        return res.status(401).json({ message: 'Email o contraseña incorrectos' });
    }

    // Generar token
    const token = jwt.sign({
        id: user.id,
        email: user.email,
        role: user.role
    }, SECRET_KEY, { expiresIn: '24h' });

    res.json({
        accessToken: token,
        user: {
            id: user.id,
            email: user.email,
            firstName: user.firstName,
            lastName: user.lastName,
            role: user.role
        }
    });
});

// Register endpoint
server.post('/register', (req, res) => {
    const { email, password, firstName, lastName, role } = req.body;
    const db = router.db;
    const users = db.get('users').value();

    // Verificar si el usuario ya existe
    const userExists = users.find(u => u.email === email);
    if (userExists) {
        return res.status(400).json({ message: 'El usuario ya existe' });
    }

    // Hashear la contraseña
    const hashedPassword = bcrypt.hashSync(password, 10);

    // Crear nuevo usuario
    const newUser = {
        id: users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1,
        email,
        password: hashedPassword,
        firstName,
        lastName,
        role: role || 'agent',
        createdAt: new Date().toISOString()
    };

    db.get('users').push(newUser).write();

    // Generar token
    const token = jwt.sign({
        id: newUser.id,
        email: newUser.email,
        role: newUser.role
    }, SECRET_KEY, { expiresIn: '24h' });

    res.status(201).json({
        accessToken: token,
        user: {
            id: newUser.id,
            email: newUser.email,
            firstName: newUser.firstName,
            lastName: newUser.lastName,
            role: newUser.role
        }
    });
});

// Middleware de autenticación para rutas protegidas
const authMiddleware = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(401).json({ message: 'Token no proporcionado' });
    }

    const token = authHeader.split(' ')[1]; // Bearer <token>

    try {
        const decoded = jwt.verify(token, SECRET_KEY);
        req.user = decoded;
        next();
    } catch (err) {
        return res.status(401).json({ message: 'Token inválido' });
    }
};

// Proteger rutas de usuarios (requiere autenticación)
server.use('/users*', authMiddleware);

// Usar el router de json-server
server.use(router);

server.listen(port, () => {
    console.log('\x1b[32m%s\x1b[0m', `✓ JSON Server con autenticación está corriendo en http://localhost:${port}`);
    console.log('\n\x1b[36m%s\x1b[0m', 'Endpoints disponibles:');
    console.log('  \x1b[33mPOST\x1b[0m   http://localhost:' + port + '/register');
    console.log('  \x1b[33mPOST\x1b[0m   http://localhost:' + port + '/login');
    console.log('  \x1b[32mGET\x1b[0m    http://localhost:' + port + '/users (requiere token)');
    console.log('  \x1b[32mGET\x1b[0m    http://localhost:' + port + '/customers');
    console.log('\n\x1b[36m%s\x1b[0m', 'Usuarios de prueba:');
    console.log('  Email: agent@example.com');
    console.log('  Email: dispatcher@example.com');
    console.log('  Email: resolutor@example.com');
    console.log('  \x1b[90m(La contraseña original debe ser establecida)\x1b[0m\n');
});