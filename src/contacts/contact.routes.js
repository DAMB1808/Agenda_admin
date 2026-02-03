// contact.routes.js
import { Router } from 'express';
import {
    getContacts,
    getContactById,
    createContact,
    updateContact,
    changeContactStatus,
} from './contact.controller.js';

import {
    validateCreateContact,
    validateUpdateContact,
    validateContactStatusChange,
    validateGetContactById,
} from '../../middlewares/contact-validator.js';

import { uploadFieldImage } from '../../middlewares/file-uploader.js';

const router = Router();

// Rutas GET
router.get('/', getContacts);
router.get('/:id', validateGetContactById, getContactById);

// Rutas POST - Requieren autenticación
router.post(
    '/',
    uploadFieldImage.single('image'),
    validateCreateContact,
    createContact
);

// Rutas PUT - Requieren autenticación
router.put(
    '/:id',
    uploadFieldImage.single('image'),
    validateUpdateContact,
    updateContact
);

router.put('/:id/activate', validateContactStatusChange, changeContactStatus);
router.put('/:id/deactivate', validateContactStatusChange, changeContactStatus);

export default router;
