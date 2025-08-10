import mongoose from "mongoose";

const { Schema, model } = mongoose;

// Define the Accordion schema as an embedded subdocument
const AccordionSchema = new Schema({
  id: { type: Number, required: true },
  accordTitle: { type: String, required: true },
  description: { type: String, required: false },
  flag: String,
  type: { type: String, enum: ["Dynamic", "Static"], default: "Dynamic" }
});

// Define the main schema with the embedded AccordionSchema
const ArenaDataSchema = new Schema({
  avatar: { type: String, required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  accordion: { type: [AccordionSchema], default: [] }
});

// Export the model without explicitly setting the collection name
export default model("ArenaData", ArenaDataSchema);
