import ArenaData from '../Model.js';
import mongoose from 'mongoose';

export const updateAccordionDescription = async (req, res) => {
  try {
    const { arenaDataId, accordionId, markdown } = req.body;

    console.log("from update accordion description api:", arenaDataId, accordionId, markdown);

    if (!arenaDataId || !accordionId || !markdown) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const result = await ArenaData.updateOne(
      { _id: arenaDataId, "accordion._id": accordionId },
      { $set: { "accordion.$.description": markdown } }
    );

    if (result.modifiedCount === 0) {
      return res.status(404).json({ message: "Accordion not found or no changes made" });
    }

    return res.status(200).json({ message: "Accordion description updated successfully" });

  } catch (error) {
    console.error("Error updating accordion description:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};
