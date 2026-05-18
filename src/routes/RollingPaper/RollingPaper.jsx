import React, { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Scrollbar, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/scrollbar";
import "./RollingPaper.css"; // CSS
import messages from "./messages"; // 메시지

const RollingPaper = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredMessages, setFilteredMessages] = useState([]);
  const [shuffledMessages, setShuffledMessages] = useState([]);

  // 세부전공별 배경 이미지 매핑
  const backgroundByMajor = {
    "기획 A반": ["/degreeshow/2024/img/RollingPaper/planning-bg-2.svg"],
    "디자인 B반": ["/degreeshow/2024/img/RollingPaper/design-bg-2.svg"],
    "디자인 C반": ["/degreeshow/2024/img/RollingPaper/design-bg-2.svg"],
    "프로그래밍 D반": ["/degreeshow/2024/img/RollingPaper/programming-bg-2.svg"],
    "전공 심화": ["/degreeshow/2024/img/RollingPaper/design-bg-2.svg"],
  };

  // 메시지 셔플 함수
  const shuffleMessages = (messagesArray) => {
    return [...messagesArray].sort(() => Math.random() - 0.5);
  };

  useEffect(() => {
    const shuffled = shuffleMessages(messages);
    setShuffledMessages(shuffled);
    setFilteredMessages(shuffled);
  }, []);

  const handleSearch = (event) => {
    const query = event.target.value.toLowerCase();
    setSearchQuery(query);

    if (query.trim() === '') {
      setFilteredMessages(shuffledMessages);
    } else {
      const filtered = shuffledMessages.filter(msg =>
        msg.name.toLowerCase().includes(query)
      );
      setFilteredMessages(filtered);
    }
  };

  const getBackgroundByMajor = (major) => {
    return backgroundByMajor[major] || '/assets/background/default.png';
  };

  return (
    <div className="rolling-paper">
      <h1>Rolling in the BE</h1>
      <p className="explanation">앞으로 나아갈 준비가 된 우리가 서로에게 남기는 메시지</p>

      {/* 검색 입력 필드 및 검색 버튼 */}
      <div className="search-container">
        <input
            type="text"
            className="search-input"
            placeholder="이름을 입력해주세요."
            value={searchQuery}
            onChange={handleSearch}
        />
        <button className="search-btn">
          <img className="search-icon" src="/degreeshow/2024/img/RollingPaper/search_btn.svg" alt="search" />
        </button>
      </div>

      {/* Swiper & Message Card */}
      <Swiper
        modules={[Autoplay]}
        slidesPerView="auto"
        spaceBetween={20}
        freeMode={false}
        className={`message-scroll-container ${searchQuery ? 'search-active' : ''}`}
        autoplay={{
          delay: 1000,
          disableOnInteraction: true,
        }}
      >
        {filteredMessages.map((msg, index) => (
          <SwiperSlide key={index} style={{ width: "24.28vw"}}>
            <div
              className={`message-card ${searchQuery ? 'fade-in' : ''}`}
              key={index}
              style={{ backgroundImage: `url(${getBackgroundByMajor(msg.major)})` }}
            >
              <div className="message_box">
                  <p className="messageTxt">{msg.content}</p>
                  <p className="majorName">{msg.major} - {msg.name}</p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default RollingPaper;