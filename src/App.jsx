import ToDoList from "./components /ToDoList";
import "./App.css";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import MainLayout from "./layout/MainLayout";

function App() {
    return (
        <div className="flex items-center justify-center  bg-[#191b1f] h-screen">
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<MainLayout />}>
                        <Route index element={<Navigate to="all" replace />} />
                        <Route path="all" element={<ToDoList filter="all" />} />
                        <Route
                            path="completed"
                            element={<ToDoList filter="completed" />}
                        />
                        <Route
                            path="uncompleted"
                            element={<ToDoList filter="uncompleted" />}
                        />
                    </Route>
                </Routes>
            </BrowserRouter>
        </div>
    );
}

export default App;
