import React, { useState, useRef, useEffect } from "react";
import "./Todo.css";
import { MdDelete } from "react-icons/md";
import { FiEdit } from "react-icons/fi";
import { IoMdDoneAll } from "react-icons/io";
import { useToast } from "./ToastContext";
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';
import { CiCalendarDate } from "react-icons/ci";
import Hoc from "../Review/Hoc";

export default function Todo() {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([]);
  const [editId, setEditId] = useState(0);
  const [dueDate, setDueDate] = useState("");
  const [dueTime, setDueTime] = useState("");
  const { showSuccess, showWarning } = useToast();
  const [percentage, setPercentage] = useState();
  const [showCalendar, setShowCalendar] = useState(false);

  const handlesubmit = (e) => {
    e.preventDefault();
  };

  const addTodo = () => {
    if (todo === '') {
      return null;
    }
    if (editId) {
      const updateTodo = todos.map((to) =>
        to.id === editId ? { ...to, list: todo, percentage, dueDate, dueTime } : to
      );
      setTodos(updateTodo);
      setEditId(0);
      setTodo("");
      setPercentage("");
      setDueDate("");
      setDueTime("");
      showSuccess("Todo updated successfully");
    } else {
      setTodos([...todos, { list: todo, id: Date.now(), status: false, percentage, dueDate, dueTime }]);
      setTodo("");
      setPercentage("");
      setDueDate("");
      setDueTime("");
      showSuccess("Todo added successfully");
    }
  };


  const inputRef = useRef("null");

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  const onDelete = (id) => {
    setTodos(todos.filter((to) => to.id !== id))
    showWarning("Todo deleted ");
  }
  const onComplete = (id) => {
    let complete = todos.map((to) => {
      if (to.id === id) {
        return ({ ...to, status: !to.status, percentage: 100 })
      }
      return to
    })
    setTodos(complete)
    showSuccess("Todo completed!");
  }

  const onEdit = (id) => {
    const editTodo = todos.find((to) => to.id === id)
    setTodo(editTodo.list)
    setDueDate(editTodo.dueDate || "");
    setDueTime(editTodo.dueTime || "");
    setPercentage(editTodo.percentage || 0);
    setEditId(editTodo.id)
    console.log(editTodo.id)
  }
  return (
    <div className="container">
      <h2>TODO APP</h2>
      <form className="form" onSubmit={handlesubmit}>
        <div className="tooltip-container">
          <input
            type="text"
            value={todo}
            ref={inputRef}
            placeholder="Enter your todo list"
            className="input todo-input"
            onChange={(event) => setTodo(event.target.value)}
          />
          <span className="tooltip-text">Todo</span>
        </div>
        <div className="tooltip-container">
          <input
            type="text"
            value={percentage}
            placeholder="Progress"
            className="input pro"
            onChange={(e) => setPercentage(e.target.value)}
          />
          <span className="tooltip-text">Progress %</span>
        </div>

        <div className="tooltip-container">
          <div className="calendar-container">
            <CiCalendarDate
              className="calendar-icon"
              onClick={() => setShowCalendar(!showCalendar)}
            />
            {showCalendar && (
              <div className="date-time-inputs">
                <input
                  type="date"
                  className="date-popup"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                />
                <input
                  type="time"
                  className="time-popup"
                  value={dueTime}
                  onChange={(e) => setDueTime(e.target.value)}
                />
              </div>
            )}
          </div>
          <span className="tooltip-text">Due Date & Time</span>
        </div>

        <button type="button" onClick={addTodo}>
          {editId ? 'EDIT' : 'ADD'}
        </button>
      </form>

      <div className="list">
        <ul>
          {todos.map((to, index) => (
            <li key={index} className="list-items">

              <div className="list-items-list" id={to.status ? "list-item" : ""}>{to.list}</div>
              <div className="hover-info">
                <div style={{ width: 40, height: 40 }} className="percentage">

                  <>
                    <svg style={{ position: 'absolute', width: 0, height: 0 }}>
                      <defs>
                        <linearGradient id={`gradientColors${index}`} gradientTransform="rotate(90)">
                          <stop offset="0%" stopColor="#ff4444" />
                          <stop offset="50%" stopColor="#ffaa00" />
                          <stop offset="100%" stopColor="#44ff44" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <CircularProgressbar
                      value={to.percentage || 0}
                      text={`${to.percentage || 0}%`}
                      styles={buildStyles({
                        rotation: 0,
                        strokeLinecap: "round",
                        textSize: "30px",
                        pathTransitionDuration: 0.5,
                        pathColor: `url(#gradientColors${index})`,
                        textColor: "#111",
                        trailColor: "#ddd",
                      })}
                    />
                  </>
                </div>
                {to.dueDate && (
                  <div className="due-date">
                    Due: {new Date(to.dueDate).toLocaleDateString()}
                    {to.dueTime && ` at ${to.dueTime}`}
                  </div>
                )}
              </div>
              <span>
                <IoMdDoneAll
                  className="list-icon"
                  id="complete"
                  title="Complete"
                  onClick={() => onComplete(to.id)}
                />
                <FiEdit
                  className="list-icon"
                  id="edit"
                  title="Edit"
                  onClick={() => onEdit(to.id)} />
                <MdDelete
                  className="list-icon"
                  id="delete"
                  title="Delete"
                  onClick={() => onDelete(to.id)}
                />
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}


export const HeadHoc = Hoc(Todo);