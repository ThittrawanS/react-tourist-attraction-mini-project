// รับค่าปัจจุบันกับฟังก์ชันอัปเดตค่ามาจากหน้า Home
// ตัวนี้ไม่รู้จัก Server ทำหน้าที่รับสิ่งที่ผู้ใช้พิมพ์อย่างเดียว
function SearchBar({ value, onChange }) {
  return (
    <input
      className="search-input"
      type="text"
      value={value}
      placeholder="หาที่เที่ยวแล้วไปกัน..."
      aria-label="ค้นหาสถานที่ท่องเที่ยว"
      onChange={(event) => {
        // ส่งข้อความใหม่ขึ้นไปทุกครั้งที่พิมพ์
        // หน้า Home จะได้ขอข้อมูลใหม่จาก Server ทันที
        onChange(event.target.value);
      }}
    />
  );
}

export default SearchBar;
