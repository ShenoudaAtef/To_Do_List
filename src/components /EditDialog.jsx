import { useContext, useState } from "react";
import { TaskDispatchContext } from "../contexts/ToDoContext";
import { SnackbarContext } from "../contexts/SnackparContext";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import TextField from "@mui/material/TextField";

export default function EditDialog({ open, onClose, task }) {
    const dispatch = useContext(TaskDispatchContext);
    const snackbar = useContext(SnackbarContext);
    const [editedTask, setEditedTask] = useState({
        title: task?.title || "",
        details: task?.details || "",
    });

    const handleEdit = () => {
        dispatch.editTask(task.id, {
            title: editedTask.title,
            details: editedTask.details,
        });
        onClose();
        snackbar.showSnackbar("تم التعديل بنجاح");
    };

    return (
        <Dialog open={open} onClose={onClose}>
            <DialogTitle id="alert-dialog-title">تعديل المهمة</DialogTitle>
            <DialogContent>
                <TextField
                    autoFocus
                    margin="dense"
                    label="العنوان"
                    type="text"
                    fullWidth
                    value={editedTask.title}
                    onChange={(e) =>
                        setEditedTask((prev) => ({
                            ...prev,
                            title: e.target.value,
                        }))
                    }
                />
                <TextField
                    margin="dense"
                    label="التفاصيل"
                    type="text"
                    fullWidth
                    multiline
                    rows={4}
                    value={editedTask.details}
                    onChange={(e) =>
                        setEditedTask((prev) => ({
                            ...prev,
                            details: e.target.value,
                        }))
                    }
                />
            </DialogContent>
            <DialogActions>
                <Button onClick={onClose} autoFocus>
                    إلغاء
                </Button>
                <Button
                    disabled={!editedTask.title}
                    onClick={handleEdit}
                    className=" disabled:bg-gray-500"
                >
                    حفظ
                </Button>
            </DialogActions>
        </Dialog>
    );
}
