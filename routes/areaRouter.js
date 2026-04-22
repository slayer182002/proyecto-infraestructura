// Importación de las librerías
import express from 'express';
import { areaServiceInstance as service } from '../services/services.js';

const router = express.Router();

/**
 * @swagger
 * tags:
 *   - name: Areas
 *     description: CRUD - Areas
 */

/**
 * @swagger
 * /areas:
 *   get:
 *     tags:
 *       - Areas
 *     summary: Obtiene una lista de todas las áreas
 *     responses:
 *       200:
 *         description: Lista de áreas obtenida con éxito
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: string
 *                     description: ID único del área
 *                     example: "63f9b23e4d1a7c001e5fbc1a"
 *                   name:
 *                     type: string
 *                     description: Nombre del área
 *                     example: "Producción"
 *                   building:
 *                     type: number
 *                     description: Número del edificio asociado
 *                     example: 3
 *       500:
 *         description: Error interno del servidor
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Internal Server Error"
 */

// Ver todas las áreas
router.get('/', async (req, res, next) => {
  try {
    const areas = await service.getAll(); // Obtener todas las áreas desde el servicio
    res.status(200).json(areas);
  } catch (error) {
    next(error);
  }
});

/**
 * @swagger
 * /areas/{id}:
 *   get:
 *     tags:
 *       - Areas
 *     summary: Obtiene los detalles de un área por ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID único del área
 *         schema:
 *           type: string
 *           example: "63f9b23e4d1a7c001e5fbc1a"
 *     responses:
 *       200:
 *         description: Área encontrada
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: string
 *                   example: "63f9b23e4d1a7c001e5fbc1a"
 *                 name:
 *                   type: string
 *                   example: "Producción"
 *                 building:
 *                   type: number
 *                   example: 3
 *       404:
 *         description: Área no encontrada
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Area not found"
 *       500:
 *         description: Error interno del servidor
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Internal Server Error"
 */

// Buscar área por id
router.get('/:idArea', async (req, res, next) => {
  try {
    const { idArea } = req.params;
    const area = await service.getById(idArea);

    if (area.error) {
      // Responder con un estado 404 o 400, según corresponda
      return res.status(404).json({ message: area.error });
    }

    res.status(200).json({
      message: 'found',
      data: area,
    });
  } catch (error) {
    next(error); // Manejo de errores inesperados
  }
});

/**
 * @swagger
 * /areas:
 *   post:
 *     tags:
 *       - Areas
 *     summary: Crea una nueva área
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 description: Nombre del área
 *                 example: "Producción"
 *               building:
 *                 type: number
 *                 description: Número del edificio asociado
 *                 example: 3
 *             required:
 *               - name
 *               - building
 *     responses:
 *       201:
 *         description: Área creada exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: string
 *                   example: "63f9b23e4d1a7c001e5fbc1a"
 *                 name:
 *                   type: string
 *                   example: "Producción"
 *                 building:
 *                   type: number
 *                   example: 3
 *       400:
 *         description: Campos requeridos faltantes o no válidos
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Missing required fields: name or building"
 *       500:
 *         description: Error interno del servidor
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Internal Server Error"
 */

// Crear área
router.post('/', async (req, res, next) => {
  try {
    const body = req.body;

    if (body.idArea) {
      return res.status(400).json({
        message: 'idArea cannot be a required field here!',
      });
    }

    // Verificar que todos los campos requeridos estén presentes
    if (!body.name || !body.building) {
      return res.status(400).json({
        message: 'Missing required fields: name or building',
      });
    }

    // Crear nueva área si todo está correcto
    const newArea = await service.create(body);
    res.status(201).json({
      message: 'created',
      data: newArea,
    });
  } catch (error) {
    next(error);
  }
});

/**
 * @swagger
 * /areas/{id}:
 *   patch:
 *     tags:
 *       - Areas
 *     summary: Actualiza un área existente
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID único del área
 *         schema:
 *           type: string
 *           example: "63f9b23e4d1a7c001e5fbc1a"
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 description: Nombre del área
 *                 example: "Producción Actualizada"
 *               building:
 *                 type: number
 *                 description: Número del edificio asociado
 *                 example: 5
 *     responses:
 *       200:
 *         description: Área actualizada exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: string
 *                   example: "63f9b23e4d1a7c001e5fbc1a"
 *                 name:
 *                   type: string
 *                   example: "Producción Actualizada"
 *                 building:
 *                   type: number
 *                   example: 5
 *       404:
 *         description: Área no encontrada
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Area not found"
 *       500:
 *         description: Error interno del servidor
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Internal Server Error"
 */

// Actualizar un área
router.patch('/:idArea', async (req, res, next) => {
  try {
    const { idArea } = req.params;
    const body = req.body;

    if (body.idArea) {
      return res.status(400).json({
        message: 'idArea cannot be a required field here!',
      });
    }

    // Verificar que todos los campos estén presentes
    if (!body.name || !body.building) {
      return res.status(400).json({
        message: 'Missing required fields: name or building',
      });
    }

    const area = await service.update(idArea, body);

    if (area.error) {
      return res.status(404).json({ message: area.error });
    }

    res.status(200).json({
      message: 'updated',
      data: area,
    });
  } catch (error) {
    next(error);
  }
});

/**
 * @swagger
 * /areas/{id}:
 *   delete:
 *     tags:
 *       - Areas
 *     summary: Elimina un área por ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID único del área
 *         schema:
 *           type: string
 *           example: "63f9b23e4d1a7c001e5fbc1a"
 *     responses:
 *       200:
 *         description: Área eliminada exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Area deleted"
 *                 id:
 *                   type: string
 *                   example: "63f9b23e4d1a7c001e5fbc1a"
 *       404:
 *         description: Área no encontrada
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Area not found"
 *       500:
 *         description: Error interno del servidor
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Internal Server Error"
 */

// Eliminar área
router.delete('/:idArea', async (req, res, next) => {
  try {
    const { idArea } = req.params;

    const result = await service.delete(idArea);

    if (result.error) {
      return res.status(404).json({ message: result.error });
    }

    res.status(200).json({
      message: 'deleted',
      data: result,
    });
  } catch (error) {
    next(error);
  }
});

export default router;
