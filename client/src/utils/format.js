// โจทย์กำหนดให้คำอธิบายที่โชว์บนการ์ดยาวได้ไม่เกิน 100 ตัวอักษร
const DESCRIPTION_LIMIT = 100;

// ยุบช่องว่างและขึ้นบรรทัดใหม่ให้เหลือประโยคเดียว
// แล้วตัดให้เหลือไม่เกิน 100 ตัวอักษร
// isTruncated เอาไว้ตัดสินใจว่าจะต่อท้ายด้วย ... หรือไม่
export function shortenDescription(description) {
  const singleLine = description.replace(/\s+/g, " ").trim();

  if (singleLine.length <= DESCRIPTION_LIMIT) {
    return {
      text: singleLine,
      isTruncated: false,
    };
  }

  return {
    text: singleLine.slice(0, DESCRIPTION_LIMIT),
    isTruncated: true,
  };
}
