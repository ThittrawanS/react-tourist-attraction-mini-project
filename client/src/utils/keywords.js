// ต่อหมวดหมู่ที่ผู้ใช้คลิกเข้าไปในช่องค้นหา
// แยกคำด้วยช่องว่าง เพื่อเช็คทั้งคำ ไม่ใช่แค่ตัวอักษรที่โผล่มาในคำอื่น
// ถ้าคำนั้นอยู่ในช่องอยู่แล้ว จะไม่ใส่ซ้ำ
// เช่น มี "เกาะ" อยู่แล้ว แล้วคลิก "ทะเล" จะได้ "เกาะ ทะเล"
export function addKeyword(currentText, keyword) {
  const keywords = currentText.trim().split(/\s+/).filter(Boolean);

  if (keywords.includes(keyword)) {
    return currentText;
  }

  if (currentText.trim() === "") {
    return keyword;
  }

  return `${currentText.trim()} ${keyword}`;
}
