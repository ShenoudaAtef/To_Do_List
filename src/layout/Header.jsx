import { Link, useLocation } from "react-router-dom";
import { Divider, Button, ButtonGroup } from "@mui/material";

export default function Header() {
    const location = useLocation();
    return (
        <header className="justify-self-center">
            <h1 className="text-center text-7xl my-4">مهامي</h1>
            <Divider />

            <nav className="flex items-center justify-center mt-4">
                <ButtonGroup
                    color="primary"
                    aria-label="navigation button group"
                >
                    <Button
                        component={Link}
                        to="/all"
                        variant={
                            location.pathname === "/all" || location.pathname === "/"
                                ? "contained"
                                : "outlined"
                        }
                    >
                        الكل
                    </Button>

                    <Button
                        component={Link}
                        to="/completed"
                        variant={
                            location.pathname === "/completed"
                                ? "contained"
                                : "outlined"
                        }
                    >
                        منجز
                    </Button>

                    <Button
                        component={Link}
                        to="/uncompleted"
                        variant={
                            location.pathname === "/uncompleted"
                                ? "contained"
                                : "outlined"
                        }
                    >
                        غير منجز
                    </Button>
                </ButtonGroup>
            </nav>
        </header>
    );
}
