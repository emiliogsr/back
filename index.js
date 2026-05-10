const express = require('express');
const cors = require('cors');
const sequelize = require('./src/config/bd');


require('./src/models/associations');

const userRoutes = require('./src/routes/userRoutes');
const imageRoutes = require('./src/routes/imageRoutes');

const app = express();

const { sendTestEmail } = require('./src/services/mailService');
const resetRoutes = require('./src/routes/resetRoutes');
const authRoutes = require('./src/routes/authRoutes');
const locationRoutes = require('./src/routes/locationRoutes');
const proRoutes = require('./src/routes/proRoutes');
const categoryRoutes = require('./src/routes/categoryRoutes.js');
const orderRoutes = require('./src/routes/orderRoutes');

const jobRoutes = require('./src/routes/jobRoutes');

// Middleware
app.use(cors());
app.use(express.json());

// Rutas
app.use('/api/users', userRoutes);
app.use('/api/images', imageRoutes);
app.use('/api/password', resetRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/location', locationRoutes);
app.use('/api/pro', proRoutes);
app.use('/api/categories', categoryRoutes);

app.use('/api/pro/orders', orderRoutes);

app.use('/api/jobs', jobRoutes);
// Server
const PORT = 3000;
sequelize.sync({ alter: true }).then(() => {
    
    app.listen(PORT, '0.0.0.0', () => {
        console.log(`🚀 Servidor corriendo en el puerto ${PORT}`);
    });
});