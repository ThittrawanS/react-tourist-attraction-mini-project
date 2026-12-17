import axios from "axios";

// Server ของโจทย์รันที่พอร์ต 4001
// ถ้าไม่ส่ง query ชื่อ keywords ไปด้วย Server จะตอบ 400
const API_URL = "http://localhost:4001";

// ขอรายการสถานที่ท่องเที่ยวจาก Server
// keywords คือข้อความในช่องค้นหาทั้งก้อน ส่งไปให้ Server กรองเอง
// Server จะเทียบกับ title, description และ tags แล้วคืนเฉพาะรายการที่เกี่ยวโยง
export async function getTrips(keywords) {
  const response = await axios.get(`${API_URL}/trips`, {
    params: {
      keywords,
    },
  });

  // โครงที่ Server ส่งกลับคือ { data: [ รายการสถานที่... ] }
  return response.data.data;
}
