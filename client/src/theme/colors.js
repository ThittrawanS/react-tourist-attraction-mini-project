// โทนทั้งหน้าแบบ Blue Grey พื้นอ่อนกว่า Ice Blue
// background คือสีพื้นเว็บ card คือสีกรอบของแต่ละสถานที่ title คือสีหัวข้อ
export const pageTheme = {
  background: "#edf2f7",
  card: "#ffffff",
  title: "#3b82f6",
};

// สีของหมวดอยู่ที่ object นี้ที่เดียว
// key คือชื่อหมวดจาก Server
// background คือสีพื้นปุ่ม color คือสีตัวอักษร
// แต่ละหมวดใช้สีไม่ซ้ำกัน
export const tagColors = {
  ทะเล: { background: "#e0f2fe", color: "#0369a1" },
  เกาะ: { background: "#99f6e4", color: "#0f766e" },
  จุดชมวิว: { background: "#ddd6fe", color: "#5b21b6" },
  ธรรมชาติ: { background: "#ecfccb", color: "#4d7c0f" },
  ตราด: { background: "#ccfbf1", color: "#115e59" },
  คาเฟ่: { background: "#ffedd5", color: "#c2410c" },
  จุดถ่ายรูป: { background: "#f3e8ff", color: "#7e22ce" },
  เที่ยวใกล้กรุง: { background: "#fef9c3", color: "#a16207" },
  กรุงเทพมหานคร: { background: "#fce7f3", color: "#be185d" },
  ชลบุรี: { background: "#cffafe", color: "#0e7490" },
  หมู่บ้าน: { background: "#d9f99d", color: "#3f6212" },
  ภูเขา: { background: "#dcfce7", color: "#15803d" },
  บ้านอีต่อง: { background: "#fef3c7", color: "#b45309" },
  กาญจนบุรี: { background: "#ffe4e6", color: "#be123c" },
  เชียงใหม่: { background: "#fae8ff", color: "#a21caf" },
  สตูล: { background: "#d1fae5", color: "#047857" },
  ต่างประเทศ: { background: "#e0e7ff", color: "#4338ca" },
  ไต้หวัน: { background: "#fee2e2", color: "#b91c1c" },
  ญี่ปุ่น: { background: "#ede9fe", color: "#6d28d9" },
  ฝรั่งเศส: { background: "#dbeafe", color: "#1d4ed8" },
  ฟินแลนด์: { background: "#ecfeff", color: "#155e75" },
  หิมะ: { background: "#f1f5f9", color: "#475569" },
};

// หาสีจากชื่อหมวด ถ้าชื่อนั้นยังไม่มีใน object ให้ใช้สีของหิมะ
export function getTagColor(tag) {
  if (tagColors[tag]) {
    return tagColors[tag];
  }

  return tagColors["หิมะ"];
}
