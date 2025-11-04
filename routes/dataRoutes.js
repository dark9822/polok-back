const express = require('express');
const router = express.Router();
const DataEntry = require('../models/DataEntry');

// Get all data entries
router.get('/', async (req, res) => {
  try {
    const entries = await DataEntry.find().sort({ createdAt: -1 });
    res.json(entries);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get single data entry
router.get('/:id', async (req, res) => {
  try {
    const entry = await DataEntry.findById(req.params.id);
    if (!entry) {
      return res.status(404).json({ message: 'Entry not found' });
    }
    res.json(entry);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create new data entry
router.post('/', async (req, res) => {
  const entry = new DataEntry({
    date: req.body.date,
    data: req.body.data,
    reg: req.body.reg,
    cold_key: req.body.cold_key,
    hot_key: req.body.hot_key,
    uid: req.body.uid,
    number: req.body.number,
    status: req.body.status || 'active',
    paid: req.body.paid || 0
  });

  try {
    const newEntry = await entry.save();
    res.status(201).json(newEntry);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update data entry
router.put('/:id', async (req, res) => {
  try {
    const entry = await DataEntry.findById(req.params.id);
    if (!entry) {
      return res.status(404).json({ message: 'Entry not found' });
    }

    Object.keys(req.body).forEach(key => {
      entry[key] = req.body[key];
    });

    const updatedEntry = await entry.save();
    res.json(updatedEntry);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete data entry
router.delete('/:id', async (req, res) => {
  try {
    const entry = await DataEntry.findById(req.params.id);
    if (!entry) {
      return res.status(404).json({ message: 'Entry not found' });
    }

    await entry.deleteOne();
    res.json({ message: 'Entry deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

