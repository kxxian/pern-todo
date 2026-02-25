import { useState } from "react";
import "./css/Todo.css";
import api from "./axios/axios";
import toast from "react-hot-toast";
import { useEffect } from "react";
import { CheckIcon, Loader2Icon, Pen, Trash, XIcon } from "lucide-react";

const Todo = () => {
  const [description, setDescription] = useState("");
  const [todos, setTodos] = useState([]);
  const [editingTodo, setEditingTodo] = useState(null);
  const [editedText, setEditedText] = useState("");
  const [loading, setLoading] = useState(false);

  const getTodos = async () => {
    try {
      setLoading(true);
      const { data } = await api.get("/api/todo");
      setTodos(data.todo);
    } catch (error) {
      toast.error(error?.response?.data?.message || error?.message);
      console.log(`Error: ${error}`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    ((async) => {
      getTodos();
    })();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post("/api/todo", {
        description,
        completed: false,
      });
      setTodos([...todos, data.todo]);
      setDescription("");
      toast.dismissAll();
      toast.success(data.message);
    } catch (error) {
      toast.dismissAll();
      toast.error(error?.response?.data?.message || error?.message);
      console.log(`Error: ${error}`);
    }
  };

  const saveEdit = async (id) => {
    try {
      const currentTodo = todos.find((todo) => todo.todo_id === id);
      const trimmedText = editedText.trim();

      if (currentTodo.description === trimmedText) {
        setEditingTodo(null);
        setEditedText("");
        return;
      }

      const { data } = await api.put(`/api/todo/${id}`, {
        description: editedText,
      });
      setEditingTodo(null);
      setEditedText("");
      setTodos(
        todos.map((todo) =>
          todo.todo_id === id
            ? { ...todo, description: editedText, completed: false }
            : todo,
        ),
      );
      toast.dismissAll();
      toast.success(data.message);
    } catch (error) {
      toast.dismissAll();
      toast.error(error?.response?.data?.message || error?.message);
      console.log(`Error: ${error}`);
    }
  };

  const deleteTodo = async (id) => {
    try {
      const confirm = window.confirm(
        "Are you sure you want to delete this todo?",
      );

      if (!confirm) return;
      const { data } = await api.delete(`/api/todo/${id}`);

      // Keep every todo whose todo_id is NOT equal to the id we want to delete.
      setTodos(todos.filter((todo) => todo.todo_id !== id));

      toast.success(data.message);
    } catch (error) {
      toast.error(error?.response?.data?.message || error?.message);
      console.log(`Error: ${error}`);
    }
  };

  const toggleCompleted = async (id) => {
    try {
      const todo = todos.find((todo) => todo.todo_id === id);
      const { data } = await api.put(`/api/todo/${id}`, {
        description: todo.description,
        completed: !todo.completed,
      });
      setTodos(
        todos.map((todo) =>
          todo.todo_id === id ? { ...todo, completed: !todo.completed } : todo,
        ),
      );
      toast.dismissAll();
      toast.success(data.message);
    } catch (error) {
      toast.dismissAll();
      toast.error(error?.response?.data?.message || error?.message);
      console.log(`Error: ${error}`);
    }
  };

  return (
    <div className="content">
      <div className="content__main">
        <h1 className="content__title">PERN TODO APP</h1>
        <form onSubmit={handleSubmit} className="content__form">
          <input
            className="content__input__description"
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="What needs to be done?"
          />
          <button className="content__button__addtask">Add Task</button>
        </form>

        {/* Todo List */}
        <div>
          {loading ? (
            <div className="content__loader">
              <Loader2Icon className="content__loader__icon" />
            </div>
          ) : todos.length === 0 ? (
            <p className="content__todolist__paragraph">
              No task available. Add a new task!
            </p>
          ) : (
            <div className="content__todolist__container">
              {todos.map((todo) => (
                <div key={todo.todo_id} style={{ paddingBottom: "4px" }}>
                  {editingTodo === todo.todo_id ? (
                    <div className="content__todolist__edit-box">
                      <input
                        type="text"
                        className="content__todolist_edit-input"
                        value={editedText}
                        onChange={(e) => setEditedText(e.target.value)}
                      />
                      <div>
                        <button
                          onClick={() => saveEdit(todo.todo_id)}
                          className="todolist__edit-input__save"
                        >
                          <CheckIcon size={16} />
                        </button>
                        <button
                          onClick={() => setEditingTodo(null)}
                          className="todolist__edit-input__cancel"
                        >
                          <XIcon size={16} />
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="content__todolist__box">
                      <div className="content__todolist">
                        <button
                          onClick={() => toggleCompleted(todo.todo_id)}
                          className={`content__todolist__button ${todo.completed ? "completed" : "not-completed"}`}
                        >
                          {todo.completed && (
                            <CheckIcon className="content__todolist__check-icon" />
                          )}
                        </button>
                        <span>{todo.description}</span>
                      </div>
                      <div className="content__todolist__actions">
                        <button
                          onClick={() => {
                            setEditingTodo(todo.todo_id);
                            setEditedText(todo.description);
                          }}
                          className="todolist__actions_edit"
                        >
                          <Pen size={16} />
                        </button>
                        <button
                          onClick={() => deleteTodo(todo.todo_id)}
                          className="todolist__actions_delete"
                        >
                          <Trash size={16} />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Todo;
