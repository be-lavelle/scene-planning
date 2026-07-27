import { Container, Box } from "@mui/material";
import { Routes, Route } from "react-router-dom";
import Header from "./Header";
import { Compare } from "./Compare";
import "./App.css";
import { Survey } from "./Survey";

function App() {
  return (
    <Box>
      <Header />
      <Container sx={{ marginTop: 4 }}>
        <Routes>
          <Route path="/" element={<Survey />} />
          <Route path="/compare" element={<Compare />} />
        </Routes>
      </Container>
    </Box>
  );
}

export default App;
