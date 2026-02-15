import { BrowserRouter, Routes, Route } from "react-router-dom";
import EventList from "./pages/EventList";
import CreateEvent from "./pages/CreateEvent";
import Register from "./pages/Register";
import "./styles.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<EventList />} />
        <Route path="/create" element={<CreateEvent />} />
        <Route path="/register/:id" element={<Register />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
