import { useSelector, useDispatch } from "react-redux";
import { useState } from "react";
import { addTodo, toggleStatus, deleteTodo } from "../stores/todoSlice";
import "../App.css";
import { Popconfirm, message } from "antd";
import { FaPlus } from "react-icons/fa";
import { IoMdClose } from "react-icons/io";

export default function TodoList() {
  const dispatch = useDispatch();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [messageApi, contextHolder] = message.useMessage();

  const currentUser = useSelector((state) => state.user.currentUser);

  const todos = useSelector((state) =>
    state.todos.filter((t) => t.owner === currentUser?.email)
  );

  const handleAdd = () => {
    if (!title.trim()) {
      messageApi.warning("Vui lòng nhập tên task!");
      return;
    }
    dispatch(addTodo(title, content, currentUser.email));
    messageApi.success("Thêm task thành công!");
    setTitle("");
    setContent("");
  };

  const handleDelete = (id) => {
    dispatch(deleteTodo(id));
    messageApi.success("Xóa task thành công!");
  };

  return (
    <div className="todo-container">
      {contextHolder}
      <div className="todo-content">
        <h1 className="todo-title">Your To Do</h1>

        <div className="todo-input-row">
          <input
            className="todo-input"
            placeholder="Add new task..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <button className="todo-add-btn" onClick={handleAdd}>
            <FaPlus />
          </button>
        </div>

        <ul className="todo-list">
          {todos.map((todo) => (
            <li key={todo.id} className="todo-item">
              <label className="todo-label">
                <input
                  type="checkbox"
                  className="todo-checkbox"
                  checked={todo.status}
                  onChange={() => dispatch(toggleStatus(todo.id))}
                />
                <span className={todo.status ? "completed" : ""}>
                  {todo.title}
                </span>
              </label>

              <Popconfirm
                title="Bạn có chắc chắn muốn xóa?"
                description={`Task: "${todo.title}" sẽ bị xóa`}
                okText="Xóa"
                cancelText="Hủy"
                onConfirm={() => handleDelete(todo.id)}
              >
                <button className="todo-delete">
                  <IoMdClose />
                </button>
              </Popconfirm>
            </li>
          ))}
        </ul>

        <p className="todo-footer">
          Your remaining todos: {todos.filter((t) => !t.status).length}
        </p>

        <p className="todo-footer-des">
          "Doing what you love is the cornerstone of having abundance in your life."
          – Wayne Dyer
        </p>
      </div>
    </div>
  );
}
