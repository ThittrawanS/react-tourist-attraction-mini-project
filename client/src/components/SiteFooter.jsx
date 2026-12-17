// บรรทัดท้ายหน้า แยกจาก trip-footer ซึ่งเป็นแถวรูปเล็กในการ์ด
// ปีดึงจากเครื่องผู้ใช้ จะได้ไม่ต้องแก้เลขทุกปี
function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <p>
        © {year} เที่ยวไหนดี · Developed by Thittrawan
      </p>
    </footer>
  );
}

export default SiteFooter;
