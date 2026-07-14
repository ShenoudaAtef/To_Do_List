import { v4 as uuidv4 } from "uuid";

export default function ToDoReducer(currentState, action) {
    switch (action.type) {
        case "ADD": {
            const newTask = {
            id: uuidv4(),
            title: action.title,
            details: "",
            completed: false,
        };
            return [...currentState, newTask];
        }
        case "DELETE": {
            return currentState.filter((task) => task.id !== action.taskId);
        }
        case "TOGGLE_COMPLETION": {
            return currentState.map((task) => 
                task.id === action.taskId ? { ...task, completed: !task.completed } : task
            );
        }
        case "EDIT": {
            return currentState.map((task) =>
                task.id === action.taskId ? { ...task, ...action.updatedTask } : task
            );
        }
        default:
            throw new Error(`Unknown action type: ${action.type}`);
    }
}