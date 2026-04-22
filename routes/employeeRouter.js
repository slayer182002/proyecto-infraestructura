import express from 'express';
import { employeeServiceInstance as service } from '../services/services.js';

const router = express.Router();

/**
 * @swagger
 * tags:
 *   - name: Employee
 *     description: CRUD - Employee
 */

/**
 * @swagger
 * /employees:
 *   get:
 *     summary: Mostrar lista de todos los empleados
 *     tags:
 *       - Employee
 *     responses:
 *       200:
 *         description: Lista de empleados obtenida con éxito
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: string
 *                     description: ID único del empleado
 *                     example: "63f9b23e4d1a7c001e5fbc1a"
 *                   name:
 *                     type: string
 *                     description: Nombre del empleado
 *                     example: "Juan"
 *                   lastName:
 *                     type: string
 *                     description: Apellido del empleado
 *                     example: "Pérez"
 *                   age:
 *                     type: number
 *                     description: Edad del empleado
 *                     example: 30
 *                   gender:
 *                     type: string
 *                     description: Género del empleado
 *                     example: "male"
 *                   departments:
 *                     type: array
 *                     items:
 *                       type: string
 *                     description: IDs de los departamentos asociados
 *                     example: ["63f9b23e4d1a7c001e5fbc1a", "63f9b23e4d1a7c001e5fbc1b", "63f9b23e4d1a7c001e5fbc1c"]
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

// Obtener todos los empleados
router.get('/', async (req, res, next) => {
  try {
    const employees = await service.getAll();
    if (employees.error) {
      return res.status(500).json({ message: employees.error });
    }
    res.status(200).json(employees);
  } catch (error) {
    next(error);
  }
});

/**
 * @swagger
 * /employees/{idEmployee}:
 *   get:
 *     summary: Obtener un empleado por ID
 *     tags:
 *       - Employee
 *     parameters:
 *       - in: path
 *         name: idEmployee
 *         required: true
 *         description: ID único del empleado
 *         schema:
 *           type: string
 *           example: "63f9b23e4d1a7c001e5fbc1a"
 *     responses:
 *       200:
 *         description: Empleado encontrado
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: string
 *                   description: ID único del empleado
 *                   example: "63f9b23e4d1a7c001e5fbc1a"
 *                 name:
 *                   type: string
 *                   example: "Juan"
 *                 lastName:
 *                   type: string
 *                   example: "Pérez"
 *                 age:
 *                   type: number
 *                   example: 30
 *                 gender:
 *                   type: string
 *                   example: "male"
 *                 departments:
 *                   type: array
 *                   items:
 *                     type: string
 *                     example: ["63f9b23e4d1a7c001e5fbc1a", "63f9b23e4d1a7c001e5fbc1b", "63f9b23e4d1a7c001e5fbc1c"]
 *       404:
 *         description: Empleado no encontrado
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Employee not found"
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

// Obtener un empleado por ID
router.get('/:idEmployee', async (req, res, next) => {
  try {
    const { idEmployee } = req.params;
    const employee = await service.getById(idEmployee);

    if (employee.error) {
      return res.status(404).json({ message: employee.error });
    }

    res.status(200).json({
      message: 'found',
      data: employee,
    });
  } catch (error) {
    next(error);
  }
});

/**
 * @swagger
 * /employees:
 *   post:
 *     summary: Crear un nuevo empleado
 *     tags:
 *       - Employee
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - lastName
 *               - age
 *               - gender
 *               - departments
 *             properties:
 *               name:
 *                 type: string
 *                 description: Nombre del empleado
 *                 example: "Juan"
 *               lastName:
 *                 type: string
 *                 description: Apellido del empleado
 *                 example: "Pérez"
 *               age:
 *                 type: number
 *                 description: Edad del empleado
 *                 example: 30
 *               gender:
 *                 type: string
 *                 description: Género del empleado
 *                 example: "male"
 *               departments:
 *                 type: array
 *                 items:
 *                   type: string
 *                   description: IDs de los departamentos asociados
 *                   example: ["63f9b23e4d1a7c001e5fbc1a", "63f9b23e4d1a7c001e5fbc1b", "63f9b23e4d1a7c001e5fbc1c"]
 *     responses:
 *       201:
 *         description: Empleado creado exitosamente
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
 *                   example: "Juan"
 *                 lastName:
 *                   type: string
 *                   example: "Pérez"
 *                 age:
 *                   type: number
 *                   example: 30
 *                 gender:
 *                   type: string
 *                   example: "male"
 *                 departments:
 *                   type: array
 *                   items:
 *                     type: string
 *                     example: ["63f9b23e4d1a7c001e5fbc1a", "63f9b23e4d1a7c001e5fbc1b", "63f9b23e4d1a7c001e5fbc1c"]
 *       400:
 *         description: Campos requeridos faltantes
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Missing required fields"
 *       409:
 *         description: Conflicto al crear el empleado
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Employee already exists"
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

// Crear un empleado
router.post('/', async (req, res, next) => {
  try {
    const body = req.body;

    if (body.idEmployee) {
      return res
        .status(400)
        .json({ message: 'idEmployee cannot be a required field here!' });
    }

    if (
      !body.name ||
      !body.lastName ||
      !body.age ||
      !body.gender ||
      !body.departments ||
      body.departments.length !== 3
    ) {
      return res.status(400).json({
        message:
          'Missing required fields: name, lastName, age, gender, or exactly 3 departments',
      });
    }

    const newEmployee = await service.create(body);

    if (newEmployee.error) {
      return res.status(409).json({ message: newEmployee.error });
    }

    res.status(201).json({
      message: 'created',
      data: newEmployee,
    });
  } catch (error) {
    next(error);
  }
});

/**
 * @swagger
 * /employees/{idEmployee}:
 *   patch:
 *     summary: Actualizar información de un empleado
 *     tags:
 *       - Employee
 *     parameters:
 *       - in: path
 *         name: idEmployee
 *         required: true
 *         description: ID único del empleado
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
 *                 description: Nombre del empleado
 *                 example: "Juan"
 *               lastName:
 *                 type: string
 *                 description: Apellido del empleado
 *                 example: "Arellano"
 *               age:
 *                 type: number
 *                 description: Edad del empleado
 *                 example: 21
 *               gender:
 *                 type: string
 *                 description: Género del empleado
 *                 example: "male"
 *               departments:
 *                 type: array
 *                 items:
 *                   type: string
 *                   description: IDs de los departamentos asociados
 *                   example: ["63f9b23e4d1a7c001e5fbc1a", "63f9b23e4d1a7c001e5fbc1b", "63f9b23e4d1a7c001e5fbc1c"]
 *     responses:
 *       200:
 *         description: Empleado actualizado exitosamente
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
 *                   example: "Juan"
 *                 lastName:
 *                   type: string
 *                   example: "Pérez"
 *                 age:
 *                   type: number
 *                   example: 30
 *                 gender:
 *                   type: string
 *                   example: "male"
 *                 departments:
 *                   type: array
 *                   items:
 *                     type: string
 *                     example: ["63f9b23e4d1a7c001e5fbc1a", "63f9b23e4d1a7c001e5fbc1b", "63f9b23e4d1a7c001e5fbc1c"]
 *       400:
 *         description: Datos inválidos o faltantes
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Invalid data provided"
 *       404:
 *         description: Empleado no encontrado
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Employee not found"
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

// Actualizar un empleado
router.patch('/:idEmployee', async (req, res, next) => {
  try {
    const { idEmployee } = req.params;
    const body = req.body;

    if (body.idEmployee) {
      return res
        .status(400)
        .json({ message: 'idEmployee cannot be a required field here!' });
    }

    if (
      !body.name ||
      !body.lastName ||
      !body.age ||
      !body.gender ||
      !body.departments ||
      body.departments.length !== 3
    ) {
      return res.status(400).json({
        message:
          'Missing required fields: name, lastName, age, gender, or exactly 3 departments',
      });
    }

    const updatedEmployee = await service.update(idEmployee, body);

    if (updatedEmployee.error) {
      return res.status(404).json({ message: updatedEmployee.error });
    }

    res.status(200).json({
      message: 'updated',
      data: updatedEmployee,
    });
  } catch (error) {
    next(error);
  }
});

/**
 * @swagger
 * /employees/{idEmployee}:
 *   delete:
 *     summary: Eliminar un empleado
 *     tags:
 *       - Employee
 *     parameters:
 *       - in: path
 *         name: idEmployee
 *         required: true
 *         description: ID único del empleado
 *         schema:
 *           type: string
 *           example: "63f9b23e4d1a7c001e5fbc1a"
 *     responses:
 *       200:
 *         description: Empleado eliminado exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   description: Mensaje de confirmación
 *                   example: "Employee deleted successfully"
 *                 data:
 *                   type: object
 *                   description: Información del empleado eliminado
 *                   properties:
 *                     id:
 *                       type: string
 *                       description: ID único del empleado eliminado
 *                       example: "63f9b23e4d1a7c001e5fbc1a"
 *                     name:
 *                       type: string
 *                       description: Nombre del empleado eliminado
 *                       example: "Juan"
 *                     lastName:
 *                       type: string
 *                       description: Apellido del empleado eliminado
 *                       example: "Pérez"
 *                     age:
 *                       type: number
 *                       description: Edad del empleado eliminado
 *                       example: 30
 *                     gender:
 *                       type: string
 *                       description: Género del empleado eliminado
 *                       example: "male"
 *                     departments:
 *                       type: array
 *                       description: IDs de los departamentos asociados al empleado eliminado
 *                       items:
 *                         type: string
 *                         example: ["63f9b23e4d1a7c001e5fbc1a", "63f9b23e4d1a7c001e5fbc1b", "63f9b23e4d1a7c001e5fbc1c"]
 *       404:
 *         description: Empleado no encontrado
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Employee not found"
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

// Eliminar un empleado
router.delete('/:idEmployee', async (req, res, next) => {
  try {
    const { idEmployee } = req.params;

    const result = await service.delete(idEmployee);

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
