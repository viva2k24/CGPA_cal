const express = require('express');
const router = express.Router();
const Result = require('../models/Result');

// Save semester result
router.post('/save', async (req, res) => {
  const { roll, reg, branch, semester, grades, gpa, cgpa } = req.body;

  try {
    let result = await Result.findOne({ roll, semester });
    if (result) {
      // Update existing result
      result.grades = grades;
      result.gpa = gpa;
      result.cgpa = cgpa;
      await result.save();
      return res.json({ msg: 'Result updated successfully', result });
    }
    // Create new result
    result = new Result({ roll, reg, branch, semester, grades, gpa, cgpa });
    await result.save();
    res.json({ msg: 'Result saved successfully', result });
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// Fetch all results for a student
router.get('/:roll', async (req, res) => {
  const { roll } = req.params;
  try {
    const results = await Result.find({ roll }).sort({ semester: 1 });
    res.json(results);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

module.exports = router;
