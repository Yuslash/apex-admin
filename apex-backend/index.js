import mongoose from "mongoose"
import dotenv from 'dotenv'
import express from 'express'
import cors from 'cors'
import ArenaData from './Model.js'
import updateContent from './updateContent.js'
import path from 'path'
import { fileURLToPath } from 'url';
import uploadFile from './Controller/uploadController.js';
import deleteFile from './Controller/deleteController.js';
import multer from 'multer';
import { updateAccordionDescription } from "./Api/updateAccordionDescription .js"
import GetAccordionDescription from "./Api/getAccordionDescription.js"
import UpdateCategory from "./Api/updateCategory.js"

dotenv.config()
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express()
const upload = multer({ dest: "challenges/" })
app.use(express.json())
app.use(cors())
app.use(express.urlencoded({extended: true}))
app.use(updateContent)
app.use('/public', express.static(path.join(__dirname, 'public')));

const port = process.env.PORT || 3000;
const uri = process.env.MONGO_URI

await mongoose.connect(uri)

const Text = mongoose.model("Text", {text: String})

app.post('/api/saveText', async (req, res) => {
    await new Text({ text: req.body.text }).save()
    res.send("saved!")
}) 

// ArenaData posting api here
app.post('/api/arenaData', async (req, res) => {

    try {
        
        const { avatar, title, description, accordion } = req.body
        
        const newArenaData = new ArenaData({ avatar, title, description, accordion })

        await newArenaData.save()

        res.status(201).json({ message: "Data Saved Successfully", data: newArenaData })

    } catch(error) {
        console.error("Error Saving Data:", error)
        res.status(500).json({ message: "Error Saving Data", error: error.message })
    }
})

//fetching the data from the database
app.get('/api/arenaData/:arenaId', async (req, res) => {

        const { arenaId } = req.params

        const arenaData = await ArenaData.findById(arenaId);  // Find data for the specific arenaId
        
        if (!arenaData) {
            return res.status(404).json({ message: "Arena not found" });
        }

        res.status(200).json({ message: "Data Fetched Successfully", data: arenaData })
})

app.get('/api/dataArena', async (req, res) => {
    const data = await ArenaData.find()
    res.status(200).json({ message: "Data Fetched Successfully", data })
})



// adding the accordion 
app.patch("/api/addAccordion/:id", async (req, res) => {
    const { id } = req.params
    const { accordTitle, flag, type } = req.body

    const arenaData = await ArenaData.findById(id);
    if (!arenaData) {
        return res.status(404).json({ message: "ArenaData not found" })
    }

    // Calculate the next id based on the maximum existing id
    const maxId = arenaData.accordion.reduce((max, item) => Math.max(max, item.id), 0)
    const newAccordion = {
        id: maxId + 1,
        accordTitle: accordTitle,
        flag: flag || "",
        type: type || "Dynamic"
    }

    arenaData.accordion.push(newAccordion)
    await arenaData.save()

    res.status(200).json({ message: "Accordion added successfully", data: arenaData })

})

app.delete('/api/removeAccordion/:arenaId/:accordionId', async (req, res) => {

    const { arenaId, accordionId } = req.params

    const updatedData = await ArenaData.findByIdAndUpdate(
        arenaId,
        { $pull: { accordion: { _id: new mongoose.Types.ObjectId(accordionId) } } },
        { new: true }
    )

    if(!updatedData) {
        return res.status(404).json({message: "data not found"})
    }

    res.status(200).json({ message: "accordion Item removed", data: updatedData })

})

//gonna update the flag
app.put("/api/update-flag/:itemId/:accordionId", async (req, res) => {

    const { itemId, accordionId } = req.params  

    const { newFlag } = req.body

    const updatedItem = await ArenaData.findOneAndUpdate(
        { _id: itemId, "accordion._id": new mongoose.Types.ObjectId(accordionId) },
        { $set: { "accordion.$.flag": newFlag }},
        { new: true}
    )

    if (!updatedItem) return res.status(404).json({ message: "Item Not Found" })

    res.json({data: updatedItem})

})

//lets write a contentEditable api


//create a challenge apihere
app.post('/api/dataArenaAdd', async (req, res) => {

    const { title, eventName } = req.body

    const newChallenge = new ArenaData({
        title: title || "Default Challenge Title",
        description: "This is a Dyanmically added Challenge later you can modifiy",
        avatar: "http",
        eventName,
        accordion: [
            {id: 1, accordTitle: "New Accordion Item", flag: "", type: 'Static'},
            {id: 2, accordTitle: "New Accordion Item", flag: "", type: 'Static'}
        ] 
    })

    await newChallenge.save()

    res.status(201).json({ message: "Challenge added successfully", data: newChallenge})

})


//dalete a challenge to write a api
app.delete('/api/dataArena/:id', async (req, res) => {

    const { id } = req.params

    const deletedData = await ArenaData.findByIdAndDelete(id)

    if(!deletedData) return res.status(404).json({ message: "Data not found" })

    res.status(200).json({ message: "Data deleted Successfully", data: deletedData })

})

app.patch('/api/updateType/:id', async (req, res) => {
    const { id } = req.params; // This is the accordion subdocument's _id (as a string)
    const { type } = req.body; // The new type value ("Dynamic" or "Static")
  
    // Use the id directly in the query
    const updatedData = await ArenaData.findOneAndUpdate(
      { "accordion._id": id },
      { $set: { "accordion.$.type": type } },
      { new: true }
    );
  
    if (!updatedData) {
      return res.status(404).json({ message: "Accordion item not found" });
    }
  
    res.status(200).json({
      message: "Type updated successfully",
      data: updatedData
    });
  });

  //get the accordionType Id
 app.get('/api/getAccordionType/:id', async (req, res) => {
    const { id } = req.params;
    const data = await ArenaData.findOne({ "accordion._id": id });
    const accordionItem = data?.accordion.find(item => item._id.toString() === id);
    res.json({ type: accordionItem?.type });
});


// update the accordionTitle
app.put('/api/accordionTitle/:id', async (req, res) => {
    const { id } = req.params
    const { accordTitle } = req.body
    await ArenaData.updateOne(
      { "accordion._id": id },
      { $set: { "accordion.$.accordTitle": accordTitle } }
    )
    res.json({ message: "Updated Successfully" })
  })
  
//writing a api to get the title id


//update the difficulty 
app.put("/api/update-difficulty/:id", async (req, res) => {
    const { id } = req.params;
    const { difficulty } = req.body;
  
      const arenaData = await ArenaData.findById(id);
      if (!arenaData) {
        return res.status(404).json({ message: "ArenaData not found" });
      }
  
      arenaData.difficulty = difficulty;
      await arenaData.save();
  
      res.status(200).json({ message: "Difficulty updated successfully", arenaData });
  
  })

  app.get('/api/challenge-levels', async (req, res) => {
  const { eventName } = req.query; // Get eventName from query params

  try {
    const docs = await ArenaData.find({}, 'challengeLevel title eventName');

    const takenLevels = {};

    docs.forEach(doc => {
      if (doc.challengeLevel?.startsWith('level') && doc.eventName) {
        if (!takenLevels[doc.eventName]) {
          takenLevels[doc.eventName] = {};
        }
        takenLevels[doc.eventName][doc.challengeLevel] = doc.title;
      }
    });

    const levels = [];
    for (let i = 1; i <= 100; i++) {
      const levelKey = `level${i}`;

      // Filter levels for the specific event group
      let levelTaken = false;
      let takenBy = null;
      if (takenLevels[eventName] && takenLevels[eventName][levelKey]) {
        levelTaken = true;
        takenBy = { eventName, title: takenLevels[eventName][levelKey] };
      }

      levels.push({
        name: levelKey,
        taken: levelTaken,
        takenBy: takenBy || null
      });
    }

    res.json(levels);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch challenge levels', error: err.message });
  }
});

  
  app.put('/api/arenaData/:id/challenge-level', async (req, res) => {
  const { level } = req.body;
  const { id } = req.params;
  const { eventName } = req.body;  // We are getting the eventName from the request body

  // Check if this level is already taken by the same event
  const existing = await ArenaData.findOne({ challengeLevel: level, eventName });

  if (existing) {
    return res.status(409).json({
      message: 'Level already taken within the same event',
      takenBy: `${existing.title} from ${existing.eventName}`
    });
  }

  // Check if this level is taken by a different event
  const levelTakenByOtherEvent = await ArenaData.findOne({ challengeLevel: level });

  // If it's taken by another event, allow the new event to take it
  if (levelTakenByOtherEvent) {
    // Assign the level to the challenge, even though it's taken by another event
    const updated = await ArenaData.findByIdAndUpdate(id, { challengeLevel: level }, { new: true });
    return res.json({ message: 'Level assigned to a different event', data: updated });
  }

  // If it's not taken, assign the level
  const updated = await ArenaData.findByIdAndUpdate(id, { challengeLevel: level }, { new: true });
  res.json({ message: 'Level assigned', data: updated });
});


  app.post('/api/arenaData/:arenaId/update-docker', async (req, res) => {
    const { arenaId } = req.params;
    const { dockerStatus, dockerName } = req.body;
  
    try {
      const arenaData = await ArenaData.findById(arenaId);
  
      if (!arenaData) {
        return res.status(404).json({ message: "Arena not found" });
      }
  
      // Correctly assigning docker as an object
      arenaData.docker = {
        status: dockerStatus,
        dockerName: dockerName
      };
  
      await arenaData.save();
  
      res.status(200).json({ message: "Docker data updated successfully", data: arenaData });
    } catch (error) {
      console.error("Error updating Docker data:", error);
      res.status(500).json({ message: "Error updating Docker data", error: error.message });
    }
  });
  


// New route to get Docker data for a specific arena
app.get('/api/arenaData/:arenaId/docker', async (req, res) => {
    const { arenaId } = req.params;

    try {
        const arenaData = await ArenaData.findById(arenaId);

        if (!arenaData || !arenaData.docker) {
            return res.status(404).json({ message: "Docker data not found" });
        }

        res.status(200).json({ message: "Docker data fetched successfully", docker: arenaData.docker });
    } catch (error) {2
        console.error("Error fetching Docker data:", error);
        res.status(500).json({ message: "Error fetching Docker data", error: error.message });
    }
});

app.post("/upload", upload.single("file"), uploadFile)
app.post("/delete", deleteFile)

const router = express.Router()

app.use(router)

router.post("/api/updateAccordionDescription", updateAccordionDescription);
router.get('/api/accordionDescription/:accordionId', GetAccordionDescription)
router.put("/api/challenges/:id/category", UpdateCategory)

app.listen(port,"0.0.0.0", () => {
    console.log(`server is running on ${port}`)
})
