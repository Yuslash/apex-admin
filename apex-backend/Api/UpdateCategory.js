import ArenaData from '../Model.js';

const UpdateCategory = async (req, res) => {
  const { id } = req.params
  const { category } = req.body

  try {
    const updated = await ArenaData.findByIdAndUpdate(
      id,
      { category },
      { new: true }
    )

    if (!updated) {
      return res.status(404).json({ message: 'Challenge not found' })
    }

    res.status(200).json({ message: 'Category updated successfully', data: updated })
  } catch (error) {
    console.error('Error updating category:', error)
    res.status(500).json({ message: 'Internal server error', error: error.message })
  }
}

export default UpdateCategory
