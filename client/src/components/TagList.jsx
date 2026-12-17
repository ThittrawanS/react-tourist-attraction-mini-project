// แสดงหมวดหมู่ของสถานที่หนึ่งแห่ง
// tags มาจาก property tags ใน response ของ Server
// แต่ละหมวดเป็นปุ่มของตัวเอง เพื่อให้แยกจากข้อความรอบข้างได้ชัด
// คลิกแล้วส่งชื่อหมวดนั้นขึ้นไปให้หน้า Home เอาไปใส่ในช่องค้นหา
function TagList({ tags, onTagClick }) {
  return (
    <div className="tag-row">
      {/* คำว่า หมวด เป็นแค่ป้ายบอกกลุ่ม ไม่ใช่ปุ่มค้นหา */}
      <span className="tag-label">หมวด</span>
      {tags.map((tag) => (
        <button
          key={tag}
          type="button"
          className="tag-button"
          onClick={() => onTagClick(tag)}
        >
          {tag}
        </button>
      ))}
    </div>
  );
}

export default TagList;
