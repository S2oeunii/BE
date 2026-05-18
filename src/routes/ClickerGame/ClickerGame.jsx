import React, { useState, useEffect, useRef } from "react";
import html2canvas from "html2canvas"; // screenshot 기능
import { saveAs } from "file-saver"; // file download 기능
import "./ClickerGame.css"; // css
import { createParticles } from "./createParticles.js"; // particle js

// 1단계 캐릭터 이미지
import rabbit_1 from "/img/character/rabbit-1.svg";
import rock_1 from "/img/character/rock-1.svg";
import octopus_1 from "/img/character/octopus-1.svg";
import ailen_1 from "/img/character/ailen-1.svg";
import glass_1 from "/img/character/glass-1.svg";

// 2단계 캐릭터 이미지 (1단계 캐릭터별 2가지 버전)
import rabbit_2_1 from "/img/character/rabbit-2-1.svg";
import rock_2_1 from "/img/character/rock-2-1.svg";
import octopus_2_1 from "/img/character/octopus-2-1.svg";
import ailen_2_1 from "/img/character/ailen-2-1.svg";
import glass_2_1 from "/img/character/glass-2-1.svg";
import rabbit_2_2 from "/img/character/rabbit-2-2.svg";
import rock_2_2 from "/img/character/rock-2-2.svg";
import octopus_2_2 from "/img/character/octopus-2-2.svg";
import ailen_2_2 from "/img/character/ailen-2-2.svg";
import glass_2_2 from "/img/character/glass-2-2.svg";

// 3단계 최종 캐릭터 이미지 (2단계 캐릭터에 따라 최종 버전 선택)
import rabbit_3_1 from "/img/character/rabbit-3-1.svg";
import rock_3_1 from "/img/character/rock-3-1.svg";
import octopus_3_1 from "/img/character/octopus-3-1.svg";
import ailen_3_1 from "/img/character/ailen-3-1.svg";
import glass_3_1 from "/img/character/glass-3-1.svg";
import rabbit_3_2 from "/img/character/rabbit-3-2.svg";
import rock_3_2 from "/img/character/rock-3-2.svg";
import octopus_3_2 from "/img/character/octopus-3-2.svg";
import ailen_3_2 from "/img/character/ailen-3-2.svg";
import glass_3_2 from "/img/character/glass-3-2.svg";

// 텍스트 이미지들
import txtBasic from "/img/clicker/txt-basic.svg";
import txtBB from "/img/clicker/txt-bb.svg";
import txtIly from "/img/clicker/txt-ily.svg";
import txtSmile from "/img/clicker/txt-smile.svg";
import txt20 from "/img/clicker/txt-20.svg";
import txtWink from "/img/clicker/txt-wink.svg";
import txt50 from "/img/clicker/txt-50.svg";
import txtTnk from "/img/clicker/txt-tnk.svg";

// 캐릭터 옆 클릭 시 뜨는 랜덤 텍스트들
const randomTexts = [
  "+ 비상",
  "+ Be high",
  "+ 非凡",
  "+ Become",
  "+ 비약",
  "+ Beyond",
  "+ Be brave",
  "+ 批出"
];

const ClickerGame = () => {
  const [clickCount, setClickCount] = useState(0); // 클릭 횟수 관리
  const screenshotRef = useRef(null); // 스크린샷을 찍을 DOM 요소를 참조
  const [initialCharacter, setInitialCharacter] = useState(null); // 1단계 캐릭터
  const [secondCharacter, setSecondCharacter] = useState(null); // 2단계 캐릭터
  const [finalCharacter, setFinalCharacter] = useState(null); // 3단계(최종) 캐릭터
  const [isHovered, setIsHovered] = useState(false); // hint 버튼 호버 상태
  const [currentTextImage, setCurrentTextImage] = useState(txtBasic); // 초기 텍스트 이미지
  const [imageSetFlags, setImageSetFlags] = useState({
    stage10: false,
    stage20: false,
    stage35: false,
    stage50: false,
  }); // 각 단계별로 이미지가 설정되었는지 확인
  const [particles, setParticles] = useState([]);
  const [floatingTextLeft, setFloatingTextLeft] = useState(null);
  const [floatingTextRight, setFloatingTextRight] = useState(null);

  // 클릭 수에 따른 텍스트 이미지 설정
  useEffect(() => {
    if (clickCount < 10) {
      setCurrentTextImage(txtBasic); // 초기 이미지
    } else if (clickCount === 10 && !imageSetFlags.stage10) {
      const randomText10 = [txtBB, txtIly, txtSmile];
      setCurrentTextImage(randomText10[Math.floor(Math.random() * randomText10.length)]);
      setImageSetFlags((prevFlags) => ({ ...prevFlags, stage10: true }));
    } else if (clickCount === 20 && !imageSetFlags.stage20) {
      setCurrentTextImage(txt20);
      setImageSetFlags((prevFlags) => ({ ...prevFlags, stage20: true }));
    } else if (clickCount === 35 && !imageSetFlags.stage35) {
      const randomText35 = [txtBB, txtIly, txtWink];
      setCurrentTextImage(randomText35[Math.floor(Math.random() * randomText35.length)]);
      setImageSetFlags((prevFlags) => ({ ...prevFlags, stage35: true }));
    } else if (clickCount === 50 && !imageSetFlags.stage50) {
      const randomText50 = [txt50, txtTnk];
      setCurrentTextImage(randomText50[Math.floor(Math.random() * randomText50.length)]);
      setImageSetFlags((prevFlags) => ({ ...prevFlags, stage50: true }));
    }
  }, [clickCount, imageSetFlags]);

  // 1단계 캐릭터 배열, 2단계와 3단계 성장 캐릭터 포함
  const stage1Characters = [
    {
      id: 1,
      img: rabbit_1,
      growth: [
        { img: rabbit_2_1, final: rabbit_3_1 },
        { img: rabbit_2_2, final: rabbit_3_2 }
      ]
    },
    {
      id: 2,
      img: rock_1,
      growth: [
        { img: rock_2_1, final: rock_3_1 },
        { img: rock_2_2, final: rock_3_2 }
      ]
    },
    {
      id: 3,
      img: octopus_1,
      growth: [
        { img: octopus_2_1, final: octopus_3_1 },
        { img: octopus_2_2, final: octopus_3_2 }
      ]
    },
    {
      id: 4,
      img: ailen_1,
      growth: [
        { img: ailen_2_1, final: ailen_3_1 },
        { img: ailen_2_2, final: ailen_3_2 }
      ]
    },
    {
      id: 5,
      img: glass_1,
      growth: [
        { img: glass_2_1, final: glass_3_1 },
        { img: glass_2_2, final: glass_3_2 }
      ]
    },
  ];

  useEffect(() => {
    // 1단계: 5개의 캐릭터 중 랜덤 선택
    const randomIndex = Math.floor(Math.random() * stage1Characters.length);
    setInitialCharacter(stage1Characters[randomIndex]);
  }, []); // 페이지 로드 시 한 번만 실행

  const handleClick = () => {
    if (clickCount < 50) {
      setClickCount(clickCount + 1);
    }

    if (clickCount + 1 === 20 && initialCharacter && !secondCharacter) {
      // 2단계: 1단계에서 선택된 캐릭터의 성장 버전 중 랜덤으로 선택
      const randomGrowth = Math.floor(Math.random() * initialCharacter.growth.length);
      setSecondCharacter(initialCharacter.growth[randomGrowth]);
    }

    if (clickCount + 1 === 50 && secondCharacter && !finalCharacter) {
      setFinalCharacter(secondCharacter.final);
      createParticles(setParticles); // 최종 단계 도달 시 파티클 생성 함수 호출
    }

    // 클릭 시 애니메이션을 위한 클래스 추가 및 제거
    const characterImg = document.querySelector(".character_img");
    characterImg.classList.add("heightBounce");
    setTimeout(() => characterImg.classList.remove("heightBounce"), 300);


    // 클릭 시 랜덤 텍스트 선택 및 표시
    const randomTextLeft = randomTexts[Math.floor(Math.random() * randomTexts.length)];
    const randomTextRight = randomTexts[Math.floor(Math.random() * randomTexts.length)];
    setFloatingTextLeft(randomTextLeft);
    setFloatingTextRight(randomTextRight);

    // 일정 시간이 지나면 텍스트 제거
    setTimeout(() => setFloatingTextLeft(null), 1000);
    setTimeout(() => setFloatingTextRight(null), 1000);
  };

  // 캐릭터 크기 결정 함수
  const getCharacterSize = () => {
    if (clickCount >= 50) {
      return 250; // 50번 클릭 후 크기
    } else if (clickCount >= 20) {
      return 150; // 20번 클릭 후 크기
    } else {
      return 100; // 초기 크기
    }
  };

  const getCurrentCharacter = () => {
    if (clickCount >= 50) {
      return finalCharacter; // 3단계(최종) 캐릭터
    } else if (clickCount >= 20) {
      return secondCharacter?.img; // 2단계 캐릭터
    } else {
      return initialCharacter?.img; // 1단계 캐릭터
    }
  };

  // 캐릭터 따라 마진 값 지정
  const getCharacterMarginTop = () => {
    if (clickCount < 20) {
      return "200px";
    } else if (clickCount < 50) {
      return "149px";
    } else {
      return "47px";
    }
  };

  // 스크린샷 찍기 및 다운로드 함수
  const [screenshotSrc, setScreenshotSrc] = useState(null); // 스크린샷 이미지를 담을 상태

  const handleScreenshotDownload = () => {
    const targetArea = document.querySelector('.character_box');

    if (!targetArea) {
      console.error("character_box element not found");
      return;
    }

    html2canvas(targetArea, {
      scale: 1.2,
      backgroundColor: null // 배경 투명도 설정
    }).then((canvas) => {
      const imgData = canvas.toDataURL('image/png');
      setScreenshotSrc(imgData);
      
      // 다운로드 트리거
      setTimeout(() => {
        const link = document.createElement('a');
        link.download = 'character_screenshot.png';
        link.href = imgData;
        link.click();
        setScreenshotSrc(null); // 다운로드 후 이미지 제거
      }, 2000); // 애니메이션 후 자동 다운로드
    });
  };

  // SNS 공유 함수
  const handleShareSNS = async (platform) => {
    const canvas = await html2canvas(screenshotRef.current);
    const imageBlob = await new Promise((resolve) => canvas.toBlob(resolve));
    const imageURL = URL.createObjectURL(imageBlob);

    if (platform === "twitter") { // Twitter = X
      window.open(
        `https://twitter.com/intent/tweet?url=${encodeURIComponent(imageURL)}&text=${encodeURIComponent(
          "We are Beetles! #KW_DMD_BE #DMD_2024_BE"
        )}`
      );
    } else if (platform === "pinterest") { // Pinterest
      window.open(
        `https://pinterest.com/pin/create/button/?url=${encodeURIComponent(imageURL)}&media=${encodeURIComponent(imageURL)}&description=${encodeURIComponent("We are KW DMD's Beetles!")}`
      );
    }
  };

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1920 && window.innerHeight >= 1080) {
        document.body.style.overflow = "hidden"; // 1920x1080 이상 해상도일 때만 스크롤 금지
      } else {
        document.body.style.overflow = "auto"; // 이하 해상도에서는 스크롤 가능
      }
    };
  
    // 초기 설정
    handleResize();
  
    // 화면 크기 변경 시마다 실행
    window.addEventListener("resize", handleResize);
  
    // 컴포넌트가 언마운트될 때 이벤트 리스너 제거
    return () => {
      window.removeEventListener("resize", handleResize);
      document.body.style.overflow = "auto"; // 컴포넌트가 사라질 때 스크롤 복구
    };
  }, []);  
  
  return (
    <div>
      <main ref={screenshotRef}>
        <div className="contents">
          <div className="back">
            <img className="backImg" src="/degreeshow/2024/img/clicker/clicker-bg.svg" />
          </div>

          <div className="character_box">
            <div className="character_box-img">
              <img src={currentTextImage} alt="Clicker Text" />
            </div>

            <div className="character">
              <div
                className="img_box"
                style={{
                  marginTop: getCharacterMarginTop(), // 단계별로 margin-top 적용
                  marginBottom: "55px" // 기존 margin-bottom 유지
                }}
              >
                {initialCharacter && (
                  <img
                    src={getCurrentCharacter()} // 현재 상태에 따라 캐릭터 이미지 선택
                    alt="캐릭터"
                    className="character_img"
                    onClick={handleClick}
                    style={{ 
                      cursor: "pointer",
                      width: `${getCharacterSize()}px`, // 클릭 횟수에 따른 크기 변화
                      height: `${getCharacterSize()}px` // 클릭 횟수에 따른 크기 변화
                    }}
                  />
                )}

                {/* 파티클 요소 렌더링 */}
                {particles.map((particle) => (
                  <div
                    key={particle.id}
                    className="particle"
                    style={{
                      "--x": particle.x,
                      "--y": particle.y,
                    }}
                  ></div>
                ))}
              </div>

              {/* 좌측 떠오르는 텍스트 */}
              {floatingTextLeft && (
                <div className="float-text-left" style={{ left: '35%', transform: 'translateX(-100%)' }}>
                  {floatingTextLeft}
                </div>
              )}

              {/* 우측 떠오르는 텍스트 */}
              {floatingTextRight && (
                <div className="float-text-right" style={{ right: '35%', transform: 'translateX(100%)' }}>
                  {floatingTextRight}
                </div>
              )}
            </div>

            <div className="info_slogan-container">
              <img
                className="info_slogan"
                src="/degreeshow/2024/img/clicker/info_slogan.svg"
                style={{ opacity: clickCount === 0 ? 1 : 0 }}
              />
            </div>

            <div
              className="click-bar"
              style={{
                opacity: clickCount >= 1 && clickCount < 50 ? 1 : 0,
              }}>
              <div
                className="progress"
                style={{
                  width: `${(clickCount / 50) * 100 }%`, // 클릭 수에 따라 너비 조절
                }}
              ></div>
            </div>
          </div>

          <div className={`screenshot_buttons ${finalCharacter ? 'visible' : ''}`}>
            <button onClick={() => handleShareSNS("pinterest")}>
                <img src="/degreeshow/2024/img/clicker/pinterest.svg" alt="pinterest" />
            </button>
            <button onClick={() => handleShareSNS("twitter")}>
                <img src="/degreeshow/2024/img/clicker/twitter.svg" alt="X" />
            </button>
            <button onClick={handleScreenshotDownload}>
                <img src="/degreeshow/2024/img/clicker/camera.svg" alt="capture" />
            </button>
          </div>
          
          <div className="hint_contents" style={{ display: clickCount >= 50 ? 'none' : 'flex' }}>
            <p
              className="hint_txt"
              style={{
                opacity: isHovered ? 1 : 0,
                transition: "opacity 0.3s ease"
              }}
            >
              순환과 가능성을 디지털 미디어와 결합한 성장형 클리커 게임 입니다.<br />
              작은 클릭을 반복해 성장의 과정을 시각적으로 체험하고, 창조적 흐름을 경험해보세요.<br />
              다양한 BE 캐릭터를 만들어 성장시키는 재미도 함께 느껴보세요!
            </p>
            
            <img
              className="hint_btn"
              src={isHovered ? "/degreeshow/2024/img/clicker/hint_hover.svg" : "/degreeshow/2024/img/clicker/hint.svg"}
              alt="Hint"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            />
          </div>

          {screenshotSrc && (
            <div className="screenshot-preview">
              <div className="polaroid-frame">
                <img src={screenshotSrc} alt="Screenshot Preview" />
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default ClickerGame;