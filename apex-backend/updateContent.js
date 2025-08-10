import ArenaData from './Model.js'
import multer from 'multer'
import express from 'express'
import fs from 'fs'
import path from 'path'

const router = express.Router()

const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, 'public'),

    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9)
        const ext = file.originalname.split('.').pop()
        cb(null, `${file.fieldname}-${uniqueSuffix}.${ext}`)
    }
})

const upload = multer({ storage })

router.put('/api/updateContentData/:id', upload.single('avatar'), async (req, res) => {
    const { id } = req.params
    const { title, description } = req.body

    try {
        const existingData = await ArenaData.findById(id)
        if (!existingData) {
            return res.status(404).json({ message: 'Content not found' })
        }

        // If there's a new file uploaded and an existing avatar, delete the old file
        if (req.file && existingData.avatar) {
            const oldAvatarPath = path.join(process.cwd(), existingData.avatar)
            fs.unlink(oldAvatarPath, err => {
                if (err) {
                    console.error('Failed to delete old avatar:', err)
                    // You might still proceed or handle this differently
                }
            })
        }

        const updateData = {}
        if (title) updateData.title = title
        if (description) updateData.description = description
        if (req.file) updateData.avatar = `/public/${req.file.filename}`

        const updateContentData = await ArenaData.findByIdAndUpdate(id, updateData, { new: true })

        res.json(updateContentData)
    } catch (err) {
        console.error(err)
        res.status(500).json({ message: 'Server error' })
    }
})

export default router
