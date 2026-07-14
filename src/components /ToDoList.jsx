import { useContext, useMemo, useState } from "react";
import { TaskContext } from "../contexts/ToDoContext";
import ToDo from "./ToDo";
import DeleteDialog from "./DeleteDialog";
import EditDialog from "./EditDialog";

export default function ToDoList({ filter }) {
    const tasks = useContext(TaskContext);

    const filteredList = useMemo(() => {
        const all = tasks;
        const completed = tasks.filter((t) => t.completed);
        const uncompleted = tasks.filter((t) => !t.completed);

        return { all, completed, uncompleted };
    }, [tasks]);

    const currentList = filteredList[filter] || filteredList.all;
    const [dialogConfig, setDialogConfig] = useState({ type: null, task: null });

    const handleEditOpen = (task) => {
        setDialogConfig({ type: "edit", task });
    };

    const handleDeleteOpen = (task) => {
        setDialogConfig({ type: "delete", task });
    };

    const handleDialogClose = () => {
        setDialogConfig({ type: null, task: null });
    };

    return (
        <div className="mt-4">
            {currentList.length === 0 && (
                <p className="text-center text-gray-500 py-6">
                    لا توجد مهام في هذا القسم حالياً.
                </p>
            )}
            
            {currentList.map((task) => (
                <ToDo
                    key={task.id}
                    task={task}
                    showDelete={handleDeleteOpen}
                    showEdit={handleEditOpen}
                />
            ))}

            {dialogConfig.type === "delete" && (
                <DeleteDialog
                    open={true}
                    onClose={handleDialogClose}
                    task={dialogConfig.task}
                />
            )}

            {dialogConfig.type === "edit" && (
                <EditDialog
                    open={true}
                    onClose={handleDialogClose}
                    task={dialogConfig.task}
                />
            )}
        </div>
    );
}