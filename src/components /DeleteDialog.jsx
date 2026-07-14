import { useContext } from "react";
import { TaskDispatchContext } from "../contexts/ToDoContext";
import { SnackbarContext } from "../contexts/SnackparContext";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";

export default function DeleteDialog({ open, onClose, task }) {
    const dispatch = useContext(TaskDispatchContext);
    const snackbar = useContext(SnackbarContext);

    const handleDelete = () => {
        if (task) {
            dispatch.deleteTask(task.id);
        }
        onClose();
        snackbar.showSnackbar("تم الحذف بنجاح");
    };

    return (
        <Dialog open={open} onClose={onClose}>
            <DialogTitle id="alert-dialog-title">
                هل أنت متأكد من حذف المهمة؟
            </DialogTitle>
            <DialogContent>
                <DialogContentText id="alert-dialog-description">
                    ستحذف المهمة نهائياً ولا يمكنك استرجاعها لاحقاً.
                </DialogContentText>
            </DialogContent>
            <DialogActions>
                <Button onClick={onClose} autoFocus>
                    تراجع
                </Button>
                <Button onClick={handleDelete} color="error">
                    حذف
                </Button>
            </DialogActions>
        </Dialog>
    );
}
