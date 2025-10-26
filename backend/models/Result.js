const mongoose = require('mongoose');

const ResultSchema = new mongoose.Schema({
  roll: { type: String, required: true },
  reg: { type: Number, required: true },
  branch: { type: String, required: true },
  semester: { type: Number, required: true },
  grades: [{ courseCode: String, grade: String }],
  gpa: { type: Number, required: true },
  cgpa: { type: Number, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Result', ResultSchema);
