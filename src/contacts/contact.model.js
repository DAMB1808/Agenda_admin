// src/contacts/contact.model.js
import mongoose from 'mongoose';

const contactSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 50,
    },
    lastName: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 50,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      unique: true,
      match: [/\S+@\S+\.\S+/, 'Email inválido'],
    },
    phone: {
      type: String,
      trim: true,
      maxlength: 20,
    },
    photo: {
      type: String,
      default: 'contacts/default_contact.jpg', // Imagen por defecto
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true, // Crea createdAt y updatedAt automáticamente
  }
);

// Crear el modelo
const Contact = mongoose.model('Contact', contactSchema);

// Exportar como default para usar con: import Contact from '...'
export default Contact;
