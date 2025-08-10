import ArenaData from '../Model.js';

const GetAccordionDescription = async (req, res) => {
  const { accordionId } = req.params;

  try {
    const data = await ArenaData.findOne({ "accordion._id": accordionId });

    if (!data) {
      return res.status(404).json({ message: "Accordion item not found" });
    }

    const accordionItem = data.accordion.find(item => item._id.toString() === accordionId);

    if (!accordionItem) {
      return res.status(404).json({ message: "Accordion item not found in data" });
    }

    res.status(200).json({ description: accordionItem.description || "" });
  } catch (error) {
    console.error("Error fetching accordion description:", error);
    res.status(500).json({ message: "Internal server error", error: error.message });
  }
}

export default GetAccordionDescription
