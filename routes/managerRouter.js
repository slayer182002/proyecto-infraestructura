import express from 'express';
import { managerServiceInstance as service } from '../services/services.js';

const router = express.Router();

/**
 * @swagger
 * tags:
 *   - name: Managers
 *     description: CRUD para la gestión de managers
 */

/**
 * @swagger
 * /managers:
 *   get:
 *     tags:
 *       - Managers
 *     summary: Obtener lista de todos los managers
 *     responses:
 *       200:
 *         description: Lista de managers obtenida con éxito
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: string
 *                     description: ID único del manager
 *                     example: "63f9b23e4d1a7c001e5fbc1a"
 *                   name:
 *                     type: string
 *                     description: Nombre del manager
 *                     example: "Juan Pérez"
 *                   study:
 *                     type: string
 *                     description: Nivel de estudios del manager
 *                     example: "Ingeniería Industrial"
 *                   shift:
 *                     type: string
 *                     description: Turno asignado al manager
 *                     example: "Nocturno"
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

router.get("/", async (req, res, next) => {
  try {
    const managers = await service.getAll();
    res.status(200).json(managers);
  } catch (error) {
    next(error);
  }
});

/**
 * @swagger
 * /managers/{idManager}:
 *   get:
 *     tags:
 *       - Managers
 *     summary: Obtener un manager por ID
 *     parameters:
 *       - in: path
 *         name: idManager
 *         required: true
 *         description: ID único del manager
 *         schema:
 *           type: string
 *           example: "63f9b23e4d1a7c001e5fbc1a"
 *     responses:
 *       200:
 *         description: Manager encontrado
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: string
 *                   description: ID único del manager
 *                   example: "63f9b23e4d1a7c001e5fbc1a"
 *                 name:
 *                   type: string
 *                   example: "Juan Pérez"
 *                 study:
 *                   type: string
 *                   example: "Ingeniería Industrial"
 *                 shift:
 *                   type: string
 *                   example: "Nocturno"
 *       404:
 *         description: Manager no encontrado
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Manager not found"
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

router.get("/:idManager", async (req, res, next) => {
  try {
    const { idManager } = req.params;
    const manager = await service.getById(idManager);

    if (!manager) {
      return res.status(404).json({ message: "Manager not found" });
    }

    res.status(200).json(manager);
  } catch (error) {
    next(error);
  }
});

/**
 * @swagger
 * /managers:
 *   post:
 *     tags:
 *       - Managers
 *     summary: Crear un nuevo manager
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - study
 *               - shift
 *             properties:
 *               name:
 *                 type: string
 *                 description: Nombre del manager
 *                 example: "Juan Pérez"
 *               study:
 *                 type: string
 *                 description: Nivel de estudios del manager
 *                 example: "Ingeniería Industrial"
 *               shift:
 *                 type: string
 *                 description: Turno asignado al manager
 *                 example: "Nocturno"
 *     responses:
 *       201:
 *         description: Manager creado exitosamente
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
 *                   example: "Juan Pérez"
 *                 study:
 *                   type: string
 *                   example: "Ingeniería Industrial"
 *                 shift:
 *                   type: string
 *                   example: "Nocturno"
 *       400:
 *         description: Campos requeridos faltantes
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Missing required fields: name, study, or shift"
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

router.post("/", async (req, res, next) => {
  try {
    const { name, study, shift } = req.body;

    if (!name || !study || !shift) {
      return res
        .status(400)
        .json({ message: "Missing required fields: name, study, or shift" });
    }

    const newManager = await service.create({ name, study, shift });
    res.status(201).json(newManager);
  } catch (error) {
    next(error);
  }
});

/**
 * @swagger
 * /managers/{idManager}:
 *   patch:
 *     tags:
 *       - Managers
 *     summary: Actualizar un manager por ID
 *     parameters:
 *       - in: path
 *         name: idManager
 *         required: true
 *         description: ID único del manager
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
 *                 description: Nombre del manager
 *                 example: "Juan Pérez Actualizado"
 *               study:
 *                 type: string
 *                 description: Nivel de estudios del manager
 *                 example: "Licenciatura en Administración"
 *               shift:
 *                 type: string
 *                 description: Turno asignado al manager
 *                 example: "Evening"
 *     responses:
 *       200:
 *         description: Manager actualizado exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: string
 *                   description: ID único del manager
 *                   example: "63f9b23e4d1a7c001e5fbc1a"
 *                 name:
 *                   type: string
 *                   description: Nombre actualizado del manager
 *                   example: "Juan Pérez Actualizado"
 *                 study:
 *                   type: string
 *                   description: Nivel de estudios actualizado del manager
 *                   example: "Licenciatura en Administración"
 *                 shift:
 *                   type: string
 *                   description: Turno actualizado del manager
 *                   example: "Evening"
 *       400:
 *         description: Campos requeridos faltantes
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Missing required fields: name, study, or shift"
 *       404:
 *         description: Manager no encontrado
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Manager not found"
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

router.patch("/:idManager", async (req, res, next) => {
  try {
    const { idManager } = req.params;
    const updates = req.body;

    if (!updates.name || !updates.study || !updates.shift) {
      return res
        .status(400)
        .json({ message: "Missing required fields: name, study, or shift" });
    }

    const updatedManager = await service.update(idManager, updates);
    res.status(200).json(updatedManager);
  } catch (error) {
    next(error);
  }
});

/**
 * @swagger
 * /managers/{idManager}:
 *   delete:
 *     tags:
 *       - Managers
 *     summary: Eliminar un manager por ID
 *     parameters:
 *       - in: path
 *         name: idManager
 *         required: true
 *         description: ID único del manager
 *         schema:
 *           type: string
 *           example: "63f9b23e4d1a7c001e5fbc1a"
 *     responses:
 *       200:
 *         description: Manager eliminado exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Manager deleted"
 *                 id:
 *                   type: string
 *                   example: "63f9b23e4d1a7c001e5fbc1a"
 *       404:
 *         description: Manager no encontrado
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Manager not found"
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

router.delete("/:idManager", async (req, res, next) => {
  try {
    const { idManager } = req.params;

    const deletedManager = await service.delete(idManager);
    res.status(200).json(deletedManager);
  } catch (error) {
    next(error);
  }
});

export default router;
