import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { useOutletContext } from "react-router-dom";
import "./MainHome.css";
import webMain from "/video/webmain.webm";
import webMainDark from "/video/webmainDark.webm";
import delightInsight from "/video/delightinsight.webm";
import delightInsightDark from "/video/delightinsightDark.webm";
import finalVideo from "/video/final.webm";
import finalVideoDark from "/video/finalDark.webm";
import wordMotion from "/video/word.webm";
import wordMotionDark from "/video/wordDark.webm";
import mobilePoster from "/assets/poster.png";
import mobilePosterDark from "/assets/posterDark.png";
import slogan from "/assets/slogan.svg";
import sloganDark from "/assets/sloganDark.svg";
import dmd from "/assets/dmd.svg";
import dmdDark from "/assets/dmdDark.svg";
import main1 from "/img/main1.png";
import main2 from "/img/main2.png";
import main2Dark from "/img/main2Dark.png";
import main3 from "/img/main3.png";
import DesignMotif from "@/components/DesignMotif";
import DesignMotifDark from "@/components/DesignMotifDark";

const MainHome = () => {
  const webMainRef = useRef(null);
  const delightInsightRef = useRef(null);
  const finalVideoRef = useRef(null);
  const wordMotionRef = useRef(null);
  const sloganRef = useRef(null);
  const designMotifRef = useRef(null);
  const { isDarkMode } = useOutletContext();

  let rootFooterRef = null; // useEffect 내에서 초기화

  useEffect(() => {
    rootFooterRef = document.querySelector(".root-footer");

    const sections = [
      webMainRef.current,
      delightInsightRef.current,
      finalVideoRef.current,
      designMotifRef.current,
      wordMotionRef.current,
      sloganRef.current,
    ];

    let isAnimating = false;
    let isDesignMotifScrolling = false;

    const playVideoInSection = (section) => {
      const video = section.querySelector("video");
      if (video) {
        video.pause();
        video.currentTime = 0;
        video.play().catch((err) => console.error(err));
      }
    };

    const handleScroll = (e) => {
      if (
        isAnimating ||
        isInFooter() ||
        isDesignMotifScrolling ||
        isInWebMain()
      )
        return;

      e.preventDefault();
      isAnimating = true;

      const direction = e.deltaY > 0 ? "next" : "prev";

      // 두 번째 섹션에서 스크롤 업 시 최상단으로 이동
      if (
        direction === "prev" &&
        isInDelightInsight() &&
        delightInsightRef.current
      ) {
        smoothScrollTo(webMainRef.current);
        setTimeout(() => {
          isAnimating = false;
        }, 1000);
        return;
      }

      scrollToSection(direction, sections);

      setTimeout(() => {
        isAnimating = false;
      }, 1000);
    };

    const handleDesignMotifScroll = (e) => {
      const motifContainer = designMotifRef.current?.querySelector(
        ".motif-img-container"
      );

      if (
        motifContainer &&
        motifContainer.scrollHeight > motifContainer.clientHeight
      ) {
        e.stopPropagation();
        isDesignMotifScrolling = true;

        motifContainer.addEventListener("scroll", () => {
          const isBottom =
            motifContainer.scrollTop + motifContainer.clientHeight >=
            motifContainer.scrollHeight;

          if (isBottom) {
            isDesignMotifScrolling = false;
          }
        });
      }
    };

    const isInFooter = () => {
      return (
        rootFooterRef &&
        rootFooterRef.getBoundingClientRect().top <= window.innerHeight
      );
    };

    const isInWebMain = () => {
      return (
        webMainRef.current &&
        webMainRef.current.getBoundingClientRect().top <= 0 &&
        webMainRef.current.getBoundingClientRect().bottom >= window.innerHeight
      );
    };

    const isInDelightInsight = () => {
      return (
        delightInsightRef.current &&
        delightInsightRef.current.getBoundingClientRect().top <=
          window.innerHeight / 3 &&
        delightInsightRef.current.getBoundingClientRect().top > 0
      );
    };

    const scrollToSection = (direction, sections) => {
      const currentIndex = sections.findIndex(
        (section) =>
          section &&
          section.getBoundingClientRect().top >= -window.innerHeight / 3 &&
          section.getBoundingClientRect().top < window.innerHeight / 3
      );

      let targetIndex;
      if (direction === "next") {
        targetIndex = Math.min(currentIndex + 1, sections.length - 1);
      } else {
        targetIndex = Math.max(currentIndex - 1, 0);
      }

      const targetSection = sections[targetIndex];
      if (targetSection) {
        smoothScrollTo(targetSection);
        playVideoInSection(targetSection);
      }
    };

    const smoothScrollTo = (target) => {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    };

    window.addEventListener("wheel", handleScroll, { passive: false });
    designMotifRef.current?.addEventListener("wheel", handleDesignMotifScroll, {
      passive: false,
    });

    playVideoInSection(webMainRef.current);

    // IntersectionObserver 로직 추가
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.target !== webMainRef.current) {
            entry.target.scrollIntoView({
              behavior: "smooth",
              block: "start",
            });
          }
        });
      },
      {
        root: null,
        rootMargin: "0px",
        threshold: 0.5,
      }
    );

    sections.forEach((section) => {
      if (section) observer.observe(section);
    });

    return () => {
      window.removeEventListener("wheel", handleScroll);
      if (designMotifRef.current) {
        designMotifRef.current.removeEventListener(
          "wheel",
          handleDesignMotifScroll
        );
      }
      sections.forEach((section) => {
        if (section) observer.unobserve(section);
      });
    };
  }, []);

  // 다크모드 변경 시 첫 비디오 재생 재설정
  useEffect(() => {
    const video = webMainRef.current?.querySelector("video");
    if (video) {
      video.pause();
      video.currentTime = 0;
      video.play().catch((err) => console.error("Video playback error", err));
    }
  }, [isDarkMode]);

  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }
  }, [isDarkMode]);

  // sound button
  const [soundOn, setSoundOn] = useState(false);

  const toggleSound = () => {
    setSoundOn((prevState) => {
      const newSoundOn = !prevState;
      const waveElements = document.querySelectorAll(".wave");

      waveElements.forEach((wave) => {
        wave.style.animationPlayState = newSoundOn ? "running" : "paused";
      });

      const audio = document.getElementById("background-audio");
      if (audio) {
        if (newSoundOn) {
          audio.play();
        } else {
          audio.pause();
        }
      }

      return newSoundOn;
    });
  };

  useEffect(() => {
    const buttonContainer = document.createElement("div");
    document.body.appendChild(buttonContainer);
    const root = createRoot(buttonContainer);

    root.render(
      <div className="sound-button" onClick={toggleSound}>
        <div className="wave"></div>
        <div className="wave"></div>
        <div className="wave"></div>
        <div className="wave"></div>
        <div className="wave"></div>
        <audio
          id="background-audio"
          src="/degreeshow/2024/sound/main-sound.mp3"
          loop
        ></audio>
      </div>
    );

    const waveElements = document.querySelectorAll(".wave");
    waveElements.forEach((wave) => {
      wave.style.animationPlayState = "paused";
    });

    return () => {
      setTimeout(() => {
        root.unmount();
        document.body.removeChild(buttonContainer);
      }, 0);
    };
  }, []);

  return (
    <div className="mainhome">
      <div ref={webMainRef} className="video-container webmain">
        <div className="webmain-text">
          <div className="webmain-right">
            <span>KAYWON UNIVERSITY OF ART & DESIGN</span>
            <span>31ST DEGREE SHOW</span>
          </div>
          <div className="webmain-left">
            <span>KAYWON DESIGN HALL 5F</span>
            <span>NOV. 22 (FRI) - NOV. 24 (SUN)</span>
          </div>
        </div>
        <video
          src={isDarkMode ? webMainDark : webMain}
          className="webmain-title"
          muted
          loop
          playsInline
          loading="lazy"
        ></video>
      </div>
      <div ref={delightInsightRef} className="video-container">
        <video
          src={isDarkMode ? delightInsightDark : delightInsight}
          className="webmain-video"
          muted
          loop
          playsInline
          loading="lazy"
        ></video>
      </div>
      <div ref={finalVideoRef} className="video-container final-video">
        <video
          src={isDarkMode ? finalVideoDark : finalVideo}
          className="webmain-video final-video"
          muted
          loop
          playsInline
          loading="lazy"
        ></video>
      </div>
      <div ref={designMotifRef} className="motif-container">
        {isDarkMode ? <DesignMotifDark /> : <DesignMotif />}
      </div>
      <div ref={wordMotionRef} className="video-container word-container">
        <video
          src={isDarkMode ? wordMotionDark : wordMotion}
          className="webmain-video word-motion"
          muted
          loop
          playsInline
          autoPlay
          loading="lazy"
        ></video>

        <div className="word-text">
          <div className="word-title">
            <h2>준비를 마치고 비상하여 비교불가한 존재로</h2>
          </div>
          <p>
            BE[biː]는 같은 발음 속에서도 다양한 의미가 존재할 수 있음을
            시각적으로 탐구하고 하나의 소리가
            <br /> 해석에 따라 무한히 확장되는 가능성을 보여줍니다. 이제 우리는
            비교불가한 존재가 될 준비를 마치고
            <br /> 비상하고자 합니다.
          </p>
        </div>
      </div>
      <div ref={sloganRef} className="slogan-container">
        <img
          src={isDarkMode ? sloganDark : slogan}
          className="slogan-img"
          alt="Slogan"
        />
        <div className="slogan-text">
          <p>
            우리는 작은 비트에서 시작해 끝없이 확장되어 가며 창조의 힘을
            발견하고 스스로의 가능성을 만들어 <br />
            나갑니다. 그 과정 속에서 우리는 무엇이든 될 수 있습니다. 우리의
            여정은 끝을 뛰어넘은 새로운 시작
            <br />
            입니다. 앞으로 더 찬란할 우리의 이야기를 계속해서 들려드리겠습니다.
          </p>
        </div>
        <img src={isDarkMode ? dmdDark : dmd} alt="DMD" className="dmd-img" />
        <div className="ar-container">
          <img src={main1} alt="Main 1" />
          <img src={isDarkMode ? main2Dark : main2} alt="Main 2" />
          <img src={main3} alt="Main 3" />
        </div>
      </div>
      <div className="mobile-container">
        <img
          src={isDarkMode ? mobilePosterDark : mobilePoster}
          loading="lazy"
          alt="Mobile Poster"
        />
        <div className="mobile-text">
          <span>
            <p>계원예술대학교</p>
            <p>디지털미디어디자인과</p>
          </span>
          <span>
            <p>NOV. 22(FRI) - NOV. 24(SUN)</p>
            <p>계원예술대학교 디자인관 5F</p>
          </span>
        </div>
      </div>
    </div>
  );
};

export default MainHome;