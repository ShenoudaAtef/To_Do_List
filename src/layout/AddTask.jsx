import { useState, useContext } from "react";
import { TaskDispatchContext } from "../contexts/ToDoContext";
import { SnackbarContext } from "../contexts/SnackparContext"; 
import { Button } from "@mui/material";
import TextField from "@mui/material/TextField";

export default function AddTask() {
    const [title, setTitle] = useState("");
    const dispatch = useContext(TaskDispatchContext);
    const snackbar = useContext(SnackbarContext); 

    return (
        <div className="flex gap-2 mt-4 justify-between">
            <TextField
                placeholder="عنوان المهمة"
                className="flex-1"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />
            <Button
                onClick={() => {
                    dispatch.addTask(title);
                    setTitle("");
                    snackbar.showSnackbar("تمت الإضافة بنجاح"); 
                }}
                variant="contained"
                disabled={!title}
                className="bg-[#99163D] disabled:bg-gray-500"
            >
                إضافة
            </Button>
        </div>
    );
}