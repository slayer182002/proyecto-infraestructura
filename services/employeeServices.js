import mongoose from "mongoose";
import Employee from "../models/employee.js";
import Department from "../models/department.js"; // Importar el modelo de departamentos

class EmployeeService {
  setDepartmentService(departmentService) {
    this.departmentService = departmentService; // Almacena la instancia de DepartmentService
  }

  async getAll() {
    try {
      return await Employee.find()
        .populate({
          path: "departments", // Población de departamentos
          populate: [
            { path: "manager", model: "Manager" }, // Población de manager dentro del departamento
            { path: "area", model: "Area" }, // Población de area dentro del departamento
          ],
        });
    } catch (error) {
      return { error: "Could not retrieve employees" }; // Error controlado
    }
  }


  async getById(id) {
    try {
      if (!mongoose.Types.ObjectId.isValid(id)) {
        return { error: "Invalid ID format" }; // Validación de ID
      }
      return await Employee.findById(id)
        .populate({
          path: "departments", // Población de departamentos
          populate: [
            { path: "manager", model: "Manager" }, // Población de manager dentro del departamento
            { path: "area", model: "Area" }, // Población de area dentro del departamento
          ],
        });
    } catch (error) {
      return { error: "Error fetching employee by ID" }; // Error controlado
    }
  }

  async create(data) {
    try {
      // Verificar que haya exactamente 3 departamentos
      if (!data.departments || data.departments.length !== 3) {
        return { error: "An employee must belong to exactly 3 departments" }; // Validación específica
      }

      // Validar que los IDs de los departamentos existan en la base de datos
      const existingDepartments = await Department.find({
        _id: { $in: data.departments },
      });

      if (existingDepartments.length !== 3) {
        return { error: "One or more provided departments do not exist" }; // Validación de existencia
      }

      // Verificar duplicados en la base de datos
      const isDuplicate = await Employee.findOne({
        name: data.name,
        lastName: data.lastName,
        age: data.age,
        gender: data.gender,
        departments: { $all: data.departments }, // Validar que tenga los mismos 3 departamentos
      });

      if (isDuplicate) {
        return { error: "Employee with the same name, last name, age, gender, and departments already exists" };
      }

      const newEmployee = new Employee(data);
      return await newEmployee.save();
    } catch (error) {
      return { error: "Could not create employee" }; // Error controlado
    }
  }

  async update(id, changes) {
    try {
      if (!mongoose.Types.ObjectId.isValid(id)) {
        return { error: "Invalid ID format" }; // Validación de ID
      }

      // Validar que existan exactamente 3 departamentos si se proporcionan
      if (changes.departments) {
        if (changes.departments.length !== 3) {
          return { error: "An employee must belong to exactly 3 departments" };
        }

        const existingDepartments = await Department.find({
          _id: { $in: changes.departments },
        });

        if (existingDepartments.length !== 3) {
          return { error: "One or more provided departments do not exist" }; // Validación de existencia
        }
      }

      const updatedEmployee = await Employee.findByIdAndUpdate(id, changes, { new: true });
      if (!updatedEmployee) {
        return { error: "Employee not found" }; // Validación de existencia
      }
      return updatedEmployee;
    } catch (error) {
      return { error: "Could not update employee" }; // Error controlado
    }
  }

  async delete(id) {
    try {
      if (!mongoose.Types.ObjectId.isValid(id)) {
        return { error: "Invalid ID format" };
      }
      const deletedEmployee = await Employee.findByIdAndDelete(id);
      if (!deletedEmployee) {
        return { error: "Employee not found" };
      }
      return deletedEmployee;
    } catch (error) {
      return { error: "Could not delete employee" };
    }
  }
}

export default EmployeeService;
