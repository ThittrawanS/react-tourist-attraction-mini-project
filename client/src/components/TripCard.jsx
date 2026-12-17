import { useEffect, useState } from "react";
import TagList from "./TagList";
import { shortenDescription } from "../utils/format";
import { pageTheme } from "../theme/colors";

// บางเบราว์เซอร์ไม่ให้ใช้ clipboard API
// เลยมีทางสำรองด้วยการเลือกข้อความแล้วสั่งคัดลอก
function copyWithFallback(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.left = "-9999px";
  document.body.appendChild(textarea);
  textarea.select();
  const didCopy = document.execCommand("copy");
  document.body.removeChild(textarea);
  return didCopy;
}

// การ์ดสถานที่ท่องเที่ยว 1 รายการ
// แสดงรูปใหญ่ 1 รูป รูปเล็ก 3 รูป ชื่อ คำอธิบายที่ตัดแล้ว หมวดหมู่ และปุ่มคัดลอกลิงก์
function TripCard({ trip, onTagClick }) {
  const [copyStatus, setCopyStatus] = useState("");
  const description = shortenDescription(trip.description);

  // รูปแรกใน photos คือรูปใหญ่ ที่เหลืออีก 3 รูปคือรูปประกอบ
  const photos = trip.photos ? trip.photos : [];
  const mainPhoto = photos[0];
  const extraPhotos = photos.slice(1, 4);

  // พอกดคัดลอกแล้ว ให้ข้อความบนปุ่มกลับไปเหมือนเดิมหลังผ่านไปครู่หนึ่ง
  useEffect(() => {
    if (!copyStatus) {
      return;
    }

    const timerId = setTimeout(() => {
      setCopyStatus("");
    }, 1500);

    return () => clearTimeout(timerId);
  }, [copyStatus]);

  async function handleCopyLink() {
    try {
      // ลิงก์ที่คัดลอกคือ url ของสถานที่นั้น จาก response ของ Server
      await navigator.clipboard.writeText(trip.url);
      setCopyStatus("คัดลอกแล้ว");
    } catch (error) {
      const didCopy = copyWithFallback(trip.url);
      setCopyStatus(didCopy ? "คัดลอกแล้ว" : "คัดลอกไม่สำเร็จ");
    }
  }

  return (
    <article className="trip-card" style={{ backgroundColor: pageTheme.card }}>
      {/* กรอบนี้ล็อกขนาดรูปใหญ่ไว้เท่ากันทุกการ์ด
          รูปจริงถูกครอปให้อยู่ในกรอบ ไม่ได้ยืดตามความยาวของข้อความ */}
      {mainPhoto && (
        <div className="trip-cover-frame">
          <img className="trip-cover" src={mainPhoto} alt={trip.title} />
        </div>
      )}

      <div className="trip-content">
        <h2 className="trip-title">{trip.title}</h2>

        <p className="trip-description">
          {/* คำอธิบายอยู่บรรทัดแรกบรรทัดเดียว ถ้ายาวกว่ากรอบจะตัดด้วย ... */}
          <span className="trip-description-text">
            {description.text}
            {description.isTruncated ? "..." : ""}
          </span>
          {/* อ่านต่ออยู่บรรทัดที่ 2 เสมอ และชิดซ้าย
              ไม่ไปเกาะท้ายประโยคทางขวาสุด ซึ่งกดยาก
              เปิด url ของรายการนี้ในแท็บใหม่ */}
          <a
            className="read-more"
            href={trip.url}
            target="_blank"
            rel="noreferrer"
          >
            อ่านต่อ
          </a>
        </p>

        <TagList tags={trip.tags} onTagClick={onTagClick} />

        {/* รูปเล็กอยู่ซ้าย ปุ่มคัดลอกอยู่ขวาและชิดล่างของแถวนี้ */}
        <div className="trip-footer">
          <div className="trip-photos">
            {extraPhotos.map((photo) => (
              <img key={photo} src={photo} alt="" />
            ))}
          </div>

          <button type="button" className="copy-button" onClick={handleCopyLink}>
            {/* ไอคอนลิงก์วาดด้วย SVG ไม่ได้ติดตั้งไลบรารีเพิ่ม */}
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M10 13a5 5 0 0 0 7.07.07l2.12-2.12a5 5 0 0 0-7.07-7.07L10.5 5.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <path
                d="M14 11a5 5 0 0 0-7.07-.07L4.8 13.05a5 5 0 0 0 7.07 7.07L13.5 18.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
            {copyStatus || "คัดลอกลิงก์"}
          </button>
        </div>
      </div>
    </article>
  );
}

export default TripCard;
