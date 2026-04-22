import mongoose from "mongoose";

const employeeSchema = new mongoose.Schema({
    name: { type: String, required: true },
    lastName: { type: String, required: true },
    age: { type: Number, required: true },
    gender: { type: String, required: true },
    departments: [
        { type: mongoose.Schema.Types.ObjectId, ref: "Department", required: true }
    ]
});

const Employee = mongoose.model("Employee", employeeSchema);
export default Employee;
