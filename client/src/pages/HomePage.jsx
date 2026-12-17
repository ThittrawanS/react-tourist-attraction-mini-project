import { useEffect, useState } from "react";
import SearchBar from "../components/SearchBar";
import SiteFooter from "../components/SiteFooter";
import TripList from "../components/TripList";
import { getTrips } from "../api/getTrips";
import { addKeyword } from "../utils/keywords";
import { pageTheme } from "../theme/colors";

function HomePage() {
  // เริ่มต้นด้วยข้อความว่าง เพื่อให้ตอนเปิดเว็บยังไม่มีการพิมพ์
  // แล้วไปขอข้อมูลทั้งหมดจาก Server
  const [keywords, setKeywords] = useState("");
  const [trips, setTrips] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  // keywords ว่าง = ยังไม่พิมพ์อะไร Server จะคืนสถานที่ทั้งหมด
  // พิมพ์หรือคลิกหมวดหมู่แล้ว keywords เปลี่ยน จึงขอข้อมูลใหม่ทันที
  useEffect(() => {
    // กันผลลัพธ์เก่ามาทับผลลัพธ์ใหม่ ถ้าผู้ใช้พิมพ์ต่อก่อน request ก่อนหน้ากลับมา
    let ignore = false;

    async function loadTrips() {
      try {
        const nextTrips = await getTrips(keywords);

        if (!ignore) {
          setTrips(nextTrips);
          setErrorMessage("");
          setIsLoading(false);
        }
      } catch (error) {
        if (!ignore) {
          setErrorMessage("ไม่สามารถดึงข้อมูลสถานที่ท่องเที่ยวได้");
          setIsLoading(false);
        }
      }
    }

    loadTrips();

    return () => {
      ignore = true;
    };
  }, [keywords]);

  function handleTagClick(tag) {
    // ใส่หมวดที่คลิกต่อท้ายช่องค้นหา ถ้ามีอยู่แล้วจะไม่ใส่ซ้ำ
    setKeywords((currentKeywords) => addKeyword(currentKeywords, tag));
  }

  return (
    <main className="page">
      <h1 className="page-title" style={{ color: pageTheme.title }}>
        เที่ยวไหนดี
      </h1>
      <SearchBar value={keywords} onChange={setKeywords} />

      {isLoading && <p className="status-message">กำลังโหลดข้อมูล...</p>}

      {errorMessage && <p className="status-message">{errorMessage}</p>}

      {!isLoading && !errorMessage && (
        <TripList trips={trips} onTagClick={handleTagClick} />
      )}

      <SiteFooter />
    </main>
  );
}

export default HomePage;
