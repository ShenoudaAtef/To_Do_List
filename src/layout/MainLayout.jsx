import { Outlet } from "react-router-dom";
import Header from "./Header";
import AddTask from "./AddTask";
import TaskProvider from "../contexts/ToDoContext";
import { SnackbarProvider } from "../contexts/SnackparContext";
import { Container } from "@mui/material";
export default function MainLayout() {
    return (
        <Container
            maxWidth="sm"
            className="bg-white rounded-md p-2 flex flex-col  "
            style={{ maxHeight: "80vh", overflowY: "auto" }}
        >
            <TaskProvider>
                <SnackbarProvider>
                    <Header />
                    <main>
                        <Outlet />
                    </main>
                    <AddTask />
                </SnackbarProvider>
            </TaskProvider>
        </Container>
    );
}
