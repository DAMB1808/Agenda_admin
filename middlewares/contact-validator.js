import { body, param } from 'express-validator';
import { checkValidators } from './check-validators.js';

// Validaciones para crear contacto
export const validateCreateContact = [
  body('firstName')
    .trim()
    .notEmpty()
    .withMessage('El nombre es obligatorio')
    .isLength({ min: 2, max: 50 })
    .withMessage('El nombre debe tener entre 2 y 50 caracteres'),
  body('lastName')
    .trim()
    .notEmpty()
    .withMessage('El apellido es obligatorio')
    .isLength({ min: 2, max: 50 })
    .withMessage('El apellido debe tener entre 2 y 50 caracteres'),
  body('email')
    .trim()
    .notEmpty()
    .withMessage('El email es obligatorio')
    .isEmail()
    .withMessage('Email inválido'),
  body('phone')
    .optional()
    .trim()
    .isLength({ max: 20 })
    .withMessage('El teléfono no puede exceder 20 caracteres'),
  checkValidators,
];

// Validación para actualizar contacto
export const validateUpdateContact = [
  param('id')
    .isMongoId()
    .withMessage('ID debe ser un ObjectId válido'),
  body('firstName')
    .optional()
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('El nombre debe tener entre 2 y 50 caracteres'),
  body('lastName')
    .optional()
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('El apellido debe tener entre 2 y 50 caracteres'),
  body('email')
    .optional()
    .trim()
    .isEmail()
    .withMessage('Email inválido'),
  body('phone')
    .optional()
    .trim()
    .isLength({ max: 20 })
    .withMessage('El teléfono no puede exceder 20 caracteres'),
  checkValidators,
];

// Validación para cambiar estado (activar/desactivar)
export const validateContactStatusChange = [
  param('id')
    .isMongoId()
    .withMessage('ID debe ser un ObjectId válido'),
  checkValidators,
];

// Validación para obtener contacto por ID
export const validateGetContactById = [
  param('id')
    .isMongoId()
    .withMessage('ID debe ser un ObjectId válido'),
  checkValidators,
];
