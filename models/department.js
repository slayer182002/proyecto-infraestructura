import mongoose from "mongoose";

const departmentSchema = new mongoose.Schema({
    name: { type: String, required: true },
    manager: { type: mongoose.Schema.Types.ObjectId, ref: "Manager", required: true },
    area: { type: mongoose.Schema.Types.ObjectId, ref: "Area", required: true }
});

const Department = mongoose.model("Department", departmentSchema);
export default Department;
