import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import { pageTheme } from "./theme/colors";
import "./App.css";

function App() {
  return (
    // พื้นสีฟ้าคลุมทั้งหน้า สีมาจาก pageTheme ใน theme/colors.js
    <div
      className="app-shell"
      style={{ backgroundColor: pageTheme.background }}
    >
      {/* BrowserRouter เปิดให้แอปอ่าน URL ได้
          ตอนนี้มีหน้าเดียว คือหน้าค้นหาที่ path / */}
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
