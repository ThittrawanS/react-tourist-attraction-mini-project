import { pageTheme } from "../theme/colors";

// รับค่าปัจจุบันกับฟังก์ชันอัปเดตค่ามาจากหน้า Home
// ตัวนี้ไม่รู้จัก Server ทำหน้าที่รับสิ่งที่ผู้ใช้พิมพ์อย่างเดียว
function SearchBar({ value, onChange }) {
  function handleSubmit(event) {
    // ค้นหาเกิดตอนพิมพ์อยู่แล้ว
    // กด Enter ในช่องจึงไม่ต้องยิง request ซ้ำ และไม่ให้ฟอร์มรีเฟรชทั้งหน้า
    event.preventDefault();
  }

  return (
    <form
      className="search-bar"
      style={{ backgroundColor: pageTheme.card }}
      onSubmit={handleSubmit}
    >
      {/* ไอคอนแว่นขยาย เป็นรูป SVG ไม่ได้ดึงจากไลบรารี */}
      <svg className="search-icon" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" strokeWidth="2" />
        <line x1="16" y1="16" x2="20.5" y2="20.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>

      <input
        className="search-input"
        type="text"
        value={value}
        placeholder="หาที่เที่ยวแล้วไปกัน ..."
        aria-label="ค้นหาสถานที่ท่องเที่ยว"
        onChange={(event) => {
          // ส่งข้อความใหม่ขึ้นไปทุกครั้งที่พิมพ์
          // หน้า Home จะได้ขอข้อมูลใหม่จาก Server ทันที
          onChange(event.target.value);
        }}
      />

      {/* โชว์ X เฉพาะตอนมีข้อความในช่อง
          กดแล้วล้างคำค้นหา ส่งค่าว่างขึ้นไปให้หน้า Home
          หน้า Home จะขอสถานที่ทั้งหมดจาก Server อีกครั้ง
          type="button" เพื่อไม่ให้ปุ่มนี้ไปสั่ง submit ฟอร์ม */}
      {value && (
        <button
          className="search-clear"
          type="button"
          aria-label="ล้างคำค้นหา"
          onClick={() => onChange("")}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <line x1="7" y1="7" x2="17" y2="17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <line x1="17" y1="7" x2="7" y2="17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
      )}
    </form>
  );
}

export default SearchBar;
