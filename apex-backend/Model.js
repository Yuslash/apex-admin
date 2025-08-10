import mongoose from "mongoose";

const { Schema, model } = mongoose;

const DockerSchema = new Schema({
  status: { type: String, enum: ["Pending", "Uploaded"], default: "Pending" },
  dockerName: { type: String }
})

// Define the Accordion schema as an embedded subdocument
const AccordionSchema = new Schema({
  id: { type: Number, required: true },
  accordTitle: { type: String, required: true },
  description: { type: String, default: "" },
  flag: String,
  type: { type: String, enum: ["Dynamic", "Static"], default: "Dynamic" }
});

// Define the main schema with the embedded AccordionSchema
const ArenaDataSchema = new Schema({
  avatar: { type: String, required: true },
  title: { type: String, required: true },
  description: { type: String, default: "This is Description" },
  accordion: { type: [AccordionSchema], default: [] },
  difficulty: {
    type: String,
    enum: ["Easy", "Intermediate", "Hard"],
    default: "Easy"
  },
  progress: {
    type: Number,
    min: 0,
    max: 100,
    default: 45
  },
  challengeLevel: {
    type: String,
    default: ""
  },
  eventName: { type: String, default: "" },
  
  docker: {
    type: DockerSchema,
    default: {}
  },
  
  category: {
  type: String,
  default: ""
},

});

// Export the model without explicitly setting the collection name
export default model("ArenaData", ArenaDataSchema);
