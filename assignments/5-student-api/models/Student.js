const mongoose = require('mongoose');
module.exports = mongoose.model('Student', new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, trim: true, lowercase: true },
  age: { type: Number, required: true, min: 18 },
  course: { type: String, required: true, trim: true },
  enrollmentDate: { type: Date, default: Date.now }
}));
