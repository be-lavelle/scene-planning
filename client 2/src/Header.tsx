import { Link } from "react-router-dom";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import { MenuButton } from "./MenuButton.tsx";

const Header = () => {
  return (
    <AppBar position="static">
      <Toolbar >
        <Typography variant="h6" component={Link} to="/">
          Scene Planning
        </Typography>

        <Box sx={{ display: { md: "flex" } }}>
          <MenuButton to="/compare" name="Compare" />
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
