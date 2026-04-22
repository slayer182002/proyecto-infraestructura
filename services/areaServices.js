import mongoose from "mongoose";
import Area from "../models/area.js";
import Department from "../models/department.js";

class AreaService {
  async getAll() {
    try {
      return await Area.find();
    } catch (error) {
      //console.error("Error fetching areas:", error.message);
      return { error: "Could not retrieve areas" }; // Retorna un error controlado
    }
  }

  async getById(id) {
    try {
      if (!mongoose.Types.ObjectId.isValid(id)) {
        return { error: "Invalid ID format" }; // Error controlado
      }
      const area = await Area.findById(id);
      if (!area) {
        return { error: "Area not found" }; // Error controlado
      }
      return area;
    } catch (error) {
      return { error: "Error fetching area by ID" }; // Error controlado
    }
  }

  async create(data) {
    try {
      const isDuplicate = await Area.findOne({ name: data.name, building: data.building });
      if (isDuplicate) {
        //console.error("Duplicate area detected:", data);
        return { error: "Area with the same name and building already exists" }; // Error controlado
      }
      const newArea = new Area(data);
      return await newArea.save();
    } catch (error) {
      //console.error("Error creating area:", error.message);
      return { error: "Could not create area" }; // Error controlado
    }
  }

  async findOne(query) {
    try {
      const area = await Area.findOne(query);
      if (!area) {
        return { error: "Area not found" };
      }
      return area;
    } catch (error) {
      return { error: "Error fetching area" };
    }
  }

  async update(id, changes) {
    try {
      if (!mongoose.Types.ObjectId.isValid(id)) {
        //console.error("Invalid ID format for update:", id);
        return { error: "Invalid ID format" }; // Error controlado
      }
      const updatedArea = await Area.findByIdAndUpdate(id, changes, { new: true });
      if (!updatedArea) {
        //console.error("Area not found for update:", id);
        return { error: "Area not found" }; // Error controlado
      }
      await Department.updateMany({ area: id }, { $set: { area: updatedArea } });
      return updatedArea;
    } catch (error) {
      //console.error("Error updating area:", error.message);
      return { error: "Could not update area" }; // Error controlado
    }
  }

  async delete(id) {
    try {
      if (!mongoose.Types.ObjectId.isValid(id)) {
        return { error: "Invalid ID format" };
      }

      // Verificar si el área está asignada a algún departamento
      const isAssigned = await Department.exists({ area: id });
      if (isAssigned) {
        return { error: "Cannot delete this area: it is assigned to a department" };
      }

      const deletedArea = await Area.findByIdAndDelete(id);
      if (!deletedArea) {
        return { error: "Area not found" };
      }
      return deletedArea;
    } catch (error) {
      return { error: "Could not delete area" };
    }
  }
}

export default AreaService;
