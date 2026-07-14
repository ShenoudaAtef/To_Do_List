import { useContext } from "react";
import { TaskDispatchContext } from "../contexts/ToDoContext";
import { SnackbarContext } from "../contexts/SnackparContext";
import { IconButton } from "@mui/material";
import DoneOutlinedIcon from "@mui/icons-material/DoneOutlined";
import ModeOutlinedIcon from "@mui/icons-material/ModeOutlined";
import DeleteOutlineIconn from "@mui/icons-material/DeleteOutline";

export default function ToDo({ task, showDelete, showEdit }) {
    const dispatch = useContext(TaskDispatchContext);
    const snackbar = useContext(SnackbarContext);

    return (
        <div className="flex justify-between gap-1.5 p-4 mt-2.5 bg-[#252F88] rounded hover:py-7 transition-all duration-300 ease-in-out">
            <div className="details text-white">
                <h3 className={`${task.completed ? "line-through" : ""}`}>
                    {task.title}
                </h3>
                <p className="text-sm text-gray-300">{task.details}</p>
            </div>
            <div className="flex gap-2 items-center">
                <IconButton
                    onClick={() => {
                        dispatch.toggleTaskCompletion(task.id);
                        snackbar.showSnackbar("تم التعديل  بنجاح");
                    }}
                    className={`${task.completed ? "text-white!" : "text-green-500!"} border! border-green-300!  ${task.completed ? "bg-green-500!" : "bg-white!"} hover:${!task.completed ? "bg-green-50!" : ""}`}
                    size="medium"
                >
                    <DoneOutlinedIcon fontSize="medium" />
                </IconButton>
                <IconButton
                    onClick={() => showEdit(task)}
                    className="bg-white! text-blue-500! border! border-blue-300! hover:bg-blue-50!"
                    size="medium"
                >
                    <ModeOutlinedIcon fontSize="medium" />
                </IconButton>
                <IconButton
                    onClick={() => showDelete(task)}
                    className="bg-white! text-red-500! border! border-red-300! hover:bg-red-50!"
                    size="medium"
                >
                    <DeleteOutlineIconn fontSize="medium" />
                </IconButton>
            </div>
        </div>
    );
}
