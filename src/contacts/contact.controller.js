// contact.controller.js

import Contact from '../contacts/contact.model.js';
import { cloudinary } from '../../middlewares/file-uploader.js';

// Obtener todos los contactos con paginación y filtros
export const getContacts = async (req, res) => {
  try {
    const { page = 1, limit = 10, isActive = true } = req.query;

    const filter = { isActive };

    const contacts = await Contact.find(filter)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });

    const total = await Contact.countDocuments(filter);

    res.status(200).json({
      success: true,
      data: contacts,
      pagination: {
        currentPage: Number(page),
        totalPages: Math.ceil(total / limit),
        totalRecords: total,
        limit: Number(limit),
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al obtener los contactos',
      error: error.message,
    });
  }
};

// Obtener contacto por ID
export const getContactById = async (req, res) => {
  try {
    const { id } = req.params;

    const contact = await Contact.findById(id);

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: 'Contacto no encontrado',
      });
    }

    res.status(200).json({
      success: true,
      data: contact,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al obtener el contacto',
      error: error.message,
    });
  }
};

// Crear nuevo contacto
export const createContact = async (req, res) => {
  try {
    const contactData = req.body;

    if (req.file) {
      const extension = req.file.path.split('.').pop();
      const filename = req.file.filename;
      const relativePath = filename.substring(
        filename.indexOf('contacts/')
      );

      contactData.photo = `${relativePath}.${extension}`;
    } else {
      // Imagen por defecto
      contactData.photo = 'contacts/default_contact';
    }

    const contact = new Contact(contactData);
    await contact.save();

    res.status(201).json({
      success: true,
      message: 'Contacto creado exitosamente',
      data: contact,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error al crear el contacto',
      error: error.message,
    });
  }
};

// Actualizar contacto
export const updateContact = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = { ...req.body };

    if (req.file) {
      const currentContact = await Contact.findById(id);

      if (currentContact && currentContact.photo) {
        const photoPath = currentContact.photo;
        const photoWithoutExt = photoPath.substring(
          0,
          photoPath.lastIndexOf('.')
        );
        const publicId = `kinal_sports/${photoWithoutExt}`;

        try {
          await cloudinary.uploader.destroy(publicId);
        } catch (deleteError) {
          console.error(
            `Error al eliminar imagen anterior: ${deleteError.message}`
          );
        }
      }

      const extension = req.file.path.split('.').pop();
      const filename = req.file.filename;
      const relativePath = filename.includes('contacts/')
        ? filename.substring(filename.indexOf('contacts/'))
        : filename;

      updateData.photo = `${relativePath}.${extension}`;
    }

    const contact = await Contact.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    });

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: 'Contacto no encontrado',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Contacto actualizado exitosamente',
      data: contact,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error al actualizar el contacto',
      error: error.message,
    });
  }
};

// Cambiar estado del contacto (activar/desactivar)
export const changeContactStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const isActive = req.url.includes('/activate');
    const action = isActive ? 'activado' : 'desactivado';

    const contact = await Contact.findByIdAndUpdate(
      id,
      { isActive },
      { new: true }
    );

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: 'Contacto no encontrado',
      });
    }

    res.status(200).json({
      success: true,
      message: `Contacto ${action} exitosamente`,
      data: contact,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al cambiar el estado del contacto',
      error: error.message,
    });
  }
};
