
const mongoose = require("mongoose");

const todoSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },

  description: {
    type: String,
    required: true
  },
    userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  createdAt: {
    type: Date,
    default: Date.now
  },

  doneAt: {
    type: Date,
    default: null
  },
  completed: {
  type: Boolean,
  default: false
}
});

const Todo = mongoose.model("Todo", todoSchema);

module.exports = Todo;
