/* eslint-disable react-refresh/only-export-components */
import { createContext, useEffect, useState,useReducer } from "react";
import ToDoReducer from "../reducers/ToDoReducer";

export const TaskContext = createContext([]);
export const TaskDispatchContext = createContext();

const initTasks = () => {
    const localData = localStorage.getItem("tasks");
    return localData ? JSON.parse(localData) : [];
};

export default function TaskProvider({ children }) {
    const [tasks, dispatch] = useReducer(ToDoReducer, [], initTasks);

    useEffect(() => {
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }, [tasks]);

    const addTask = (title) => {
        dispatch({ type: "ADD", title });
    };

    const deleteTask = (taskId) => {
        dispatch({ type: "DELETE", taskId });
    };

    const toggleTaskCompletion = (taskId) => {
        dispatch({ type: "TOGGLE_COMPLETION", taskId });
    };

    const editTask = (taskId, updatedTask) => {
        dispatch({ type: "EDIT", taskId, updatedTask });
    };
    
    return (
        <TaskContext.Provider value={tasks}>
            <TaskDispatchContext.Provider
                value={{ addTask, deleteTask, toggleTaskCompletion, editTask }}
            >
                {children}
            </TaskDispatchContext.Provider>
        </TaskContext.Provider>
    );
}
