import pool from "../db.js";

// Create new todo
export const createTodo = async (req, res) => {
  try {
    const { description, completed } = req.body;
    if (!description) {
      return res.status(400).json({ message: "Description is required" });
    }

    const newTodo = await pool.query(
      "INSERT INTO todo (description, completed) VALUES ($1, $2) RETURNING *",
      [description, completed || false],
    );
    res.json({
      message: "Todo created successfully",
      todo: newTodo.rows[0],
    });
  } catch (error) {
    console.log(`Error: ${error}`);
    res.status(500).json({ message: error.code || error.message });
  }
};

// Get all todo
export const getTodos = async (req, res) => {
  try {
    const getTodos = await pool.query("SELECT * FROM todo ORDER BY todo_id");
    res.json({ todo: getTodos.rows });
  } catch (error) {
    res.status(500).json({ message: error.code || error.message });
    console.log(`Error: ${error}`);
  }
};

// Update todo
export const updateTodo = async (req, res) => {
  try {
    const { id } = req.params;
    const { description, completed } = req.body;
    if (!description) {
      return res.status(400).json({ message: "Description is required" });
    }

    const updatedTodo = await pool.query(
      "UPDATE todo SET description = $1, completed = $2 WHERE todo_id = $3 RETURNING *",
      [description, completed || false, id],
    );

    if (updatedTodo.rows.length === 0) {
      return res.status(404).json({ message: "Todo not found" });
    }

    res.json({
      message: "Todo updated successfully.",
      todo: updatedTodo.rows[0],
    });
  } catch (error) {
    res.status(500).json({ message: error.code || error.message });
    console.log(`Error: ${error}`);
  }
};

// Delete todo
export const deleteTodo = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await pool.query(
      "DELETE FROM todo WHERE todo_id = $1 RETURNING *",
      [id],
    );
    // Check if todo to deleted exist
    if (deleted.rows.length === 0) {
      return res.status(404).json({ message: "Todo not found" });
    }
    res.json({ message: "Todo deleted successfully." });
  } catch (error) {
    res.staus(500).json({ message: error.code || error.message });
    console.log(`Error: ${error}`);
  }
};
