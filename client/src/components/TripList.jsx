import TripCard from "./TripCard";

// รับรายการที่ Server ส่งกลับมา แล้ววาดทีละการ์ด
// ถ้ารายการว่าง แปลว่าไม่มีสถานที่ที่ตรงกับคำค้นหา
function TripList({ trips, onTagClick }) {
  if (trips.length === 0) {
    return (
      <p className="status-message">ไม่พบสถานที่ท่องเที่ยวที่ตรงกับคำค้นหา</p>
    );
  }

  return (
    <section className="trip-list">
      {trips.map((trip) => (
        // eid เป็นรหัสเฉพาะของแต่ละสถานที่ เลยใช้เป็น key
        <TripCard key={trip.eid} trip={trip} onTagClick={onTagClick} />
      ))}
    </section>
  );
}

export default TripList;
