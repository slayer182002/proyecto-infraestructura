import mongoose from "mongoose";
import Manager from "../models/manager.js";
import Department from "../models/department.js";

class ManagerService {
  async getAll() {
    try {
      return await Manager.find();
    } catch (error) {
      return { error: "Could not retrieve managers" }; // Error controlado
    }
  }

  async getById(id) {
    try {
      if (!mongoose.Types.ObjectId.isValid(id)) {
        return { error: "Invalid ID format" }; // Error controlado
      }
      const manager = await Manager.findById(id);
      if (!manager) {
        return { error: "Manager not found" }; // Error controlado
      }
      return manager;
    } catch (error) {
      return { error: "Error fetching manager by ID" }; // Error controlado
    }
  }

  async create(data) {
    try {
      const isDuplicate = await Manager.findOne({
        name: data.name,
        study: data.study,
        shift: data.shift,
      });
      if (isDuplicate) {
        return { error: "Manager with the same name, study, and shift already exists" }; // Error controlado
      }
      const newManager = new Manager(data);
      return await newManager.save();
    } catch (error) {
      return { error: "Could not create manager" }; // Error controlado
    }
  }

  async findOne(query) {
    try {
      const manager = await Manager.findOne(query);
      if (!manager) {
        return { error: "Manager not found" };
      }
      return area;
    } catch (error) {
      return { error: "Error fetching manager" };
    }
  }

  async update(id, changes) {
    try {
      if (!mongoose.Types.ObjectId.isValid(id)) {
        return { error: "Invalid ID format" }; // Error controlado
      }
      const updatedManager = await Manager.findByIdAndUpdate(id, changes, { new: true });
      if (!updatedManager) {
        return { error: "Manager not found" }; // Error controlado
      }

      // Actualizar referencias en departamentos
      await Department.updateMany({ manager: id }, { $set: { manager: updatedManager } });
      return updatedManager;
    } catch (error) {
      return { error: "Could not update manager" }; // Error controlado
    }
  }

  async delete(id) {
    try {
      if (!mongoose.Types.ObjectId.isValid(id)) {
        return { error: "Invalid ID format" };
      }

      // Verificar si el gerente está asignado a algún departamento
      const isAssigned = await Department.exists({ manager: id });
      if (isAssigned) {
        return { error: "Cannot delete this manager: it is assigned to a department" };
      }

      const deletedManager = await Manager.findByIdAndDelete(id);
      if (!deletedManager) {
        return { error: "Manager not found" };
      }
      return deletedManager;
    } catch (error) {
      return { error: "Could not delete manager" };
    }
  }
}

export default ManagerService;
