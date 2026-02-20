const mongoose = require('mongoose');

const TaskSchema = new mongoose.Schema({
  text: { type: String, required: [true, 'Please add a task name'] },
  completed: { type: Boolean, default: false },
  createdAt: { type: Date,  default: Date.now }
});

module.exports = mongoose.model('Task', TaskSchema);