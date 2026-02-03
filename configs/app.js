'use strict';

// Importaciones
import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import helmet from 'helmet';
import { corsOptions } from './cors-configuration.js';
import { dbConnection } from './db.js';
import { helmetConfiguration  } from './helmet-configuration.js';
import { requestLimit } from '../middlewares/request-limit.js';

import contactRoutes from '../src/contacts/contact.routes.js'; // ajustado al recurso contactos

const BASE_URL = '/agenda_admin/v1';

// Configuración de middlewares
const middlewares = (app) => {
    app.use(helmet(helmetConfiguration));
    // Extiende límite a 10MB
    app.use(cors(corsOptions));
    app.use(express.urlencoded({ extended: false, limit: '10mb' }));
    app.use(express.json({ limit: '10mb' }));
    // Cors definido
    app.use(express.json({requestLimit}));
    // Logger de requests
    app.use(morgan('dev'));
};

// Configuración de rutas
const routes = (app) => {
    app.use(`${BASE_URL}/contacts`, contactRoutes);

};

// Función para iniciar el servidor
const initServer = async () => {
    const app = express();
    const PORT = process.env.PORT || 3001;

    try {
        // Conexión a la base de datos
        await dbConnection();

        // Middlewares
        middlewares(app);

        // Rutas
        routes(app);

        // Ruta de prueba HEAD
        // Ruta de prueba HEAD
        app.get(`${BASE_URL}/HEAD`, (req, res) => {
            res.status(200).json({
                status: 'ok',
                service: 'angenda_admin',
                version: '1.0.0',
            });
        });


        // Iniciar servidor
        app.listen(PORT, () => {
            console.log(`Servidor corriendo en el puerto ${PORT}`);
            console.log(`Base URL: http://localhost:${PORT}${BASE_URL}`);
        });
    } catch (error) {
        console.error('Error al iniciar el servidor:', error);
    }
};

export { initServer };
