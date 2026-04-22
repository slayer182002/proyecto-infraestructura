import express from 'express';
import { departmentServiceInstance as service } from '../services/services.js';

const router = express.Router();

/**
 * @swagger
 * tags:
 *   - name: Departments
 *     description: CRUD para la gestión de departamentos
 */

/**
 * @swagger
 * /departments:
 *   get:
 *     tags:
 *       - Departments
 *     summary: Obtener lista de todos los departamentos
 *     responses:
 *       200:
 *         description: Lista de departamentos obtenida con éxito
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: string
 *                     description: ID único del departamento
 *                     example: "63f9b23e4d1a7c001e5fbc1a"
 *                   name:
 *                     type: string
 *                     description: Nombre del departamento
 *                     example: "Producción"
 *                   manager:
 *                     type: string
 *                     description: ID del manager asignado
 *                     example: "63f9b23e4d1a7c001e5fbc1b"
 *                   area:
 *                     type: string
 *                     description: ID del área asociada
 *                     example: "63f9b23e4d1a7c001e5fbc1c"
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

router.get('/', async (req, res, next) => {
  try {
    const departments = await service.getAll();
    res.status(200).json(departments);
  } catch (error) {
    next(error);
  }
});

/**
 * @swagger
 * /departments/{idDepartment}:
 *   get:
 *     tags:
 *       - Departments
 *     summary: Obtener un departamento por ID
 *     parameters:
 *       - in: path
 *         name: idDepartment
 *         required: true
 *         description: ID único del departamento
 *         schema:
 *           type: string
 *           example: "63f9b23e4d1a7c001e5fbc1a"
 *     responses:
 *       200:
 *         description: Departamento encontrado
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: string
 *                   description: ID único del departamento
 *                   example: "63f9b23e4d1a7c001e5fbc1a"
 *                 name:
 *                   type: string
 *                   example: "Producción"
 *                 manager:
 *                   type: string
 *                   example: "63f9b23e4d1a7c001e5fbc1b"
 *                 area:
 *                   type: string
 *                   example: "63f9b23e4d1a7c001e5fbc1c"
 *       404:
 *         description: Departamento no encontrado
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Department not found"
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

router.get('/:idDepartment', async (req, res, next) => {
  try {
    const { idDepartment } = req.params;
    const department = await service.getById(idDepartment);

    if (!department) {
      return res.status(404).json({ message: "Department not found" });
    }

    res.status(200).json(department);
  } catch (error) {
    next(error);
  }
});

/**
 * @swagger
 * /departments:
 *   post:
 *     tags:
 *       - Departments
 *     summary: Crear un nuevo departamento
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - manager
 *               - area
 *             properties:
 *               name:
 *                 type: string
 *                 description: Nombre del departamento
 *                 example: "Producción"
 *               manager:
 *                 type: string
 *                 description: ID del manager asignado
 *                 example: "63f9b23e4d1a7c001e5fbc1b"
 *               area:
 *                 type: string
 *                 description: ID del área asociada
 *                 example: "63f9b23e4d1a7c001e5fbc1c"
 *     responses:
 *       201:
 *         description: Departamento creado exitosamente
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
 *                 manager:
 *                   type: string
 *                   example: "63f9b23e4d1a7c001e5fbc1b"
 *                 area:
 *                   type: string
 *                   example: "63f9b23e4d1a7c001e5fbc1c"
 *       400:
 *         description: Campos requeridos faltantes
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Missing required fields: name, manager, or area"
 *       404:
 *         description: Área o gerente no encontrado
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Manager or Area not found"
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

router.post('/', async (req, res, next) => {
  try {
    const { name, manager, area } = req.body;

    if (!name || !manager || !area) {
      return res
        .status(400)
        .json({ message: "Missing required fields: name, manager, or area" });
    }

    const newDepartment = await service.create({ name, manager, area });
    res.status(201).json(newDepartment);
  } catch (error) {
    next(error);
  }
});

/**
 * @swagger
 * /departments/{idDepartment}:
 *   patch:
 *     tags:
 *       - Departments
 *     summary: Actualizar un departamento por ID
 *     parameters:
 *       - in: path
 *         name: idDepartment
 *         required: true
 *         description: ID único del departamento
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
 *                 description: Nuevo nombre del departamento
 *                 example: "Producción Avanzada"
 *               manager:
 *                 type: string
 *                 description: Nuevo ID del manager asignado
 *                 example: "63f9b23e4d1a7c001e5fbc1b"
 *               area:
 *                 type: string
 *                 description: Nuevo ID del área asociada
 *                 example: "63f9b23e4d1a7c001e5fbc1c"
 *     responses:
 *       200:
 *         description: Departamento actualizado exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: string
 *                   description: ID único del departamento
 *                   example: "63f9b23e4d1a7c001e5fbc1a"
 *                 name:
 *                   type: string
 *                   description: Nombre actualizado del departamento
 *                   example: "Producción Avanzada"
 *                 manager:
 *                   type: string
 *                   description: ID actualizado del manager asignado
 *                   example: "63f9b23e4d1a7c001e5fbc1b"
 *                 area:
 *                   type: string
 *                   description: ID actualizado del área asociada
 *                   example: "63f9b23e4d1a7c001e5fbc1c"
 *       400:
 *         description: Campos requeridos faltantes o inválidos
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Missing required fields: name, manager, or area"
 *       404:
 *         description: Departamento, área o gerente no encontrado
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Department, Manager, or Area not found"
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

router.patch('/:idDepartment', async (req, res, next) => {
  try {
    const { idDepartment } = req.params;
    const updates = req.body;

    if (!updates.name || !updates.manager || !updates.area) {
      return res
        .status(400)
        .json({ message: "Missing required fields: name, manager, or area" });
    }

    const updatedDepartment = await service.update(idDepartment, updates);
    res.status(200).json(updatedDepartment);
  } catch (error) {
    next(error);
  }
});

/**
 * @swagger
 * /departments/{idDepartment}:
 *   delete:
 *     tags:
 *       - Departments
 *     summary: Eliminar un departamento por ID
 *     parameters:
 *       - in: path
 *         name: idDepartment
 *         required: true
 *         description: ID único del departamento
 *         schema:
 *           type: string
 *           example: "63f9b23e4d1a7c001e5fbc1a"
 *     responses:
 *       200:
 *         description: Departamento eliminado exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   description: Mensaje de éxito
 *                   example: "Department deleted successfully"
 *                 data:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: string
 *                       description: ID único del departamento eliminado
 *                       example: "63f9b23e4d1a7c001e5fbc1a"
 *                     name:
 *                       type: string
 *                       description: Nombre del departamento eliminado
 *                       example: "Producción"
 *                     manager:
 *                       type: string
 *                       description: ID del manager asignado al departamento eliminado
 *                       example: "63f9b23e4d1a7c001e5fbc1b"
 *                     area:
 *                       type: string
 *                       description: ID del área asociada al departamento eliminado
 *                       example: "63f9b23e4d1a7c001e5fbc1c"
 *       404:
 *         description: Departamento no encontrado
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Department not found"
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

router.delete('/:idDepartment', async (req, res, next) => {
  try {
    const { idDepartment } = req.params;

    const deletedDepartment = await service.delete(idDepartment);
    res.status(200).json(deletedDepartment);
  } catch (error) {
    next(error);
  }
});

export default router;
