
const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/Users");
const Todo = require("../models/Todo")
const authMiddleware = require("../middleware/auth");

const router = express.Router();

// SIGNUP
router.post("/signup", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "All fields are required"
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        message: "Password must be at least 6 characters"
      });
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(409).json({
        message: "Email already registered"
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword
    });

    const token = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET_KEY,
      { expiresIn: "1h" }
    );

    res.status(201).json({
      message: "Registration successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// LOGIN
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password"
      });
    }

    const isMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid email or password"
      });
    }

    const token = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET_KEY,
      { expiresIn: "1h" }
    );

    res.json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

//ADD TODO *

router.post("/todos", authMiddleware, async (req, res) => {
  try {
    const { title, description } = req.body;

    const todo = await Todo.create({
      title,
      description,
      userId: req.user.userId
    });

    res.status(201).json(todo);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

// FETCH TODO TO EDIT TODO *
router.get("/todos/:id", authMiddleware, async (req, res) => {
  try {
    const todo = await Todo.findOne({
      _id: req.params.id,
      userId: req.user.userId
    });

    if (!todo) {
      return res.status(404).json({
        message: "Todo not found"
      });
    }

    res.json(todo);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
//update todo *
router.put("/todos/:id", authMiddleware, async (req, res) => {
  try {
    const updatedTodo = await Todo.findOneAndUpdate(
      {
        _id: req.params.id,
        userId: req.user.userId
      },
      {
        title: req.body.title,
        description: req.body.description
      },
      { new: true, runValidators: true }
    );

    if (!updatedTodo) {
      return res.status(404).json({
        message: "Todo not found"
      });
    }

    res.json(updatedTodo);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

//DELETE TODO *

router.delete("/todos/:id", authMiddleware, async (req, res) => {
  try {
    const todo = await Todo.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.userId
    });

    if (!todo) {
      return res.status(404).json({
        message: "Todo not found"
      });
    }

    res.json({
      message: "Todo deleted successfully"
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

//GET TODOS *
router.get("/todos", authMiddleware, async (req, res) => {
  try {
    const todos = await Todo.find({
      userId: req.user.userId
    });

    res.json(todos);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
}) 
//TODO DONE *
router.patch("/todos/:id/done", authMiddleware, async (req, res) => {
  try {
    const todo = await Todo.findOneAndUpdate(
      {
        _id: req.params.id,
        userId: req.user.userId
      },
      {
        completed: true,
        completedAt: new Date()
      },
      { new: true }
    );

    if (!todo) {
      return res.status(404).json({
        message: "Todo not found"
      });
    }

    res.json({
      message: "Todo completed successfully",
      todo
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
module.exports = router;
