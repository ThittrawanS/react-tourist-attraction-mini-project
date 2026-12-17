import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import "./App.css";

function App() {
  return (
    // BrowserRouter เปิดให้แอปอ่าน URL ได้
    // ตอนนี้มีหน้าเดียว คือหน้าค้นหาที่ path /
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
