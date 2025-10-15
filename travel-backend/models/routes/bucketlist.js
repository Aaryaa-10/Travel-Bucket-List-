const express = require('express');
const router = express.Router();
const BucketItem = require('../BucketItem');

// GET all
router.get('/', async (req, res) => {
  try {
    const items = await BucketItem.find();
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST new country
router.post('/', async (req, res) => {
  const item = new BucketItem({
    countryName: req.body.countryName,
    countryCode: req.body.countryCode,
    image: req.body.image,          // ✅ Added this
    visited: req.body.visited || false,
    favorite: req.body.favorite || false
  });

  try {
    const newItem = await item.save();
    res.status(201).json(newItem);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT - update visited, favorite or image
router.put('/:id', async (req, res) => {
  try {
    const updatedItem = await BucketItem.findByIdAndUpdate(
      req.params.id,
      {
        visited: req.body.visited,
        favorite: req.body.favorite,
        image: req.body.image         // ✅ Added this
      },
      { new: true }
    );
    res.json(updatedItem);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE
router.delete('/:id', async (req, res) => {
  try {
    const deletedItem = await BucketItem.findByIdAndDelete(req.params.id);
    if (!deletedItem) return res.status(404).json({ message: 'Country not found' });
    res.json({ message: 'Country deleted successfully', deletedItem });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
