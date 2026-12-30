const mongoose = require('mongoose');
const Student = require('../models/Student');

const handle = (fn) => async (req, res) => {
  try {
    if (req.params.id && !mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ error: 'Invalid student ID' });
    }
    await fn(req, res);
  } catch (err) {
    if (err.code === 11000) return res.status(400).json({ error: 'Email already exists' });
    if (err.name === 'ValidationError' || err.name === 'CastError') {
      return res.status(400).json({ error: err.message });
    }
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
};
const reply = (res, student) =>
  student ? res.json(student) : res.status(404).json({ error: 'Student not found' });

exports.create = handle(async (req, res) => {
  res.status(201).json(await Student.create(req.body));
});

exports.getAll = handle(async (req, res) => {
  const filter = {};
  if (req.query.minAge !== undefined) {
    const minAge = Number(req.query.minAge);
    if (!Number.isFinite(minAge)) return res.status(400).json({ error: 'minAge must be a number' });
    filter.age = { $gte: minAge };
  }
  res.json(await Student.find(filter));
});

exports.getOne = handle(async (req, res) => reply(res, await Student.findById(req.params.id)));

exports.update = handle(async (req, res) => {
  const student = await Student.findByIdAndUpdate(
    req.params.id, { $set: req.body || {} }, { new: true, runValidators: true });
  reply(res, student);
});

exports.remove = handle(async (req, res) => reply(res, await Student.findByIdAndDelete(req.params.id)));
