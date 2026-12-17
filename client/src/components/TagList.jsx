// แสดงหมวดหมู่ของสถานที่หนึ่งแห่ง
// tags มาจาก property tags ใน response ของ Server
// คลิกแล้วส่งชื่อหมวดนั้นขึ้นไปให้หน้า Home เอาไปใส่ในช่องค้นหา
function TagList({ tags, onTagClick }) {
  return (
    <div className="tag-row">
      <span>หมวด</span>
      {tags.map((tag, index) => {
        const isLast = index === tags.length - 1;

        return (
          <span key={tag}>
            {/* คั่นหมวดสุดท้ายด้วยคำว่า "และ" ตามแบบในภาพโจทย์ */}
            {isLast && tags.length > 1 ? "และ " : ""}
            <button
              type="button"
              className="tag-button"
              onClick={() => onTagClick(tag)}
            >
              {tag}
            </button>
          </span>
        );
      })}
    </div>
  );
}

export default TagList;
