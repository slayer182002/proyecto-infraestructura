import mongoose from "mongoose";

const managerSchema = new mongoose.Schema({
    name: { type: String, required: true },
    study: { type: String, required: true },
    shift: { type: String, required: true }
});

const Manager = mongoose.model("Manager", managerSchema);
export default Manager;
