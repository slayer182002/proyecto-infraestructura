import mongoose from "mongoose";
import Department from "../models/department.js";
import Employee from "../models/employee.js";

class DepartmentService {
  setAreaService(areaService) {
    this.areaService = areaService;
  }

  setManagerService(managerService) {
    this.managerService = managerService;
  }

  async getAll() {
    try {
      return await Department.find().populate("area manager");
    } catch (error) {
      return { error: "Could not retrieve departments" };
    }
  }

  async getById(id) {
    try {
      if (!mongoose.Types.ObjectId.isValid(id)) {
        return { error: "Invalid ID format" };
      }
      const department = await Department.findById(id).populate("area manager");
      if (!department) {
        return { error: "Department not found" };
      }
      return department;
    } catch (error) {
      return { error: "Error fetching department by ID" };
    }
  }

  async create(data) {
    try {
      // Validar que el área y el gerente existan
      const areaExists = await this.areaService.getById(data.area);
      const managerExists = await this.managerService.getById(data.manager);

      if (!areaExists || areaExists.error) {
        return { error: "Area not found" }; // Si el área no existe
      }
      if (!managerExists || managerExists.error) {
        return { error: "Manager not found" }; // Si el gerente no existe
      }

      const newDepartment = new Department(data);
      return await newDepartment.save();
    } catch (error) {
      return { error: "Could not create department" };
    }
  }

  async update(id, changes) {
    try {
      if (!mongoose.Types.ObjectId.isValid(id)) {
        return { error: 'Invalid ID format' };
      }

      if (changes.area) {
        const areaExists = await this.areaService.getById(changes.area);
        if (!areaExists || areaExists.error) {
          return { error: 'Area not found' };
        }
      }

      if (changes.manager) {
        const managerExists = await this.managerService.getById(changes.manager);
        if (!managerExists || managerExists.error) {
          return { error: 'Manager not found' };
        }
      }

      const updatedDepartment = await Department.findByIdAndUpdate(id, changes, { new: true });
      if (!updatedDepartment) {
        return { error: 'Department not found' };
      }
      return updatedDepartment;
    } catch (error) {
      return { error: 'Could not update department' };
    }
  }

  async delete(id) {
    try {
      // Validar formato del ID
      if (!mongoose.Types.ObjectId.isValid(id)) {
        return { error: "Invalid ID format" };
      }

      // Verificar si el departamento está asignado a algún empleado
      const isAssigned = await Employee.exists({ departments: id });
      if (isAssigned) {
        return { error: "Cannot delete this department: it is assigned to an employee" };
      }

      // Eliminar el departamento
      const deletedDepartment = await Department.findByIdAndDelete(id);
      if (!deletedDepartment) {
        return { error: "Department not Found" };
      }

      return deletedDepartment;
    } catch (error) {
      console.error(`Error deleting department: ${error.message}`);
      return { error: "Could not delete department" };
    }
  }
}

export default DepartmentService;
