import React, { useEffect, useRef, useState } from "react";
import "@/styles/designMotifDark.css";
import motif1 from "/assets/motif-1.svg";
import motif2 from "/assets/motif-2.svg";
import motif3 from "/assets/motif-3.svg";
import dot from "/assets/dotDark.svg";
import line from "/assets/line.svg";
import plane from "/assets/planeDark.svg";

const DesignMotifDark = () => {
  const motifImgRef = useRef(null);
  const motifContainerRef = useRef(null);
  const isSnappingRef = useRef(false);
  const lastSnapPointRef = useRef(0);

  const [currentText, setCurrentText] = useState({
    title: "점",
    subtitle: "DOT : 아이디어의 시작",
    content: `모든 창조는 하나의 작은 점에서 시작됩니다. 이 작은 점은 프로젝트의
      핵심 아이디어로 자리 잡으며, 창조의 시작을 의미합니다. 기획자는 이 첫
      점을 찍는 역할로서 전체적인 큰 그림을 염두에 두고 창의적인 아이디어를
      바탕으로 프로젝트의 방향성과 개념을 세웁니다.`,
  });

  const [currentImage, setCurrentImage] = useState(motif3);
  const [currentIcon, setCurrentIcon] = useState(dot);
  const [isWhiteText, setIsWhiteText] = useState(true);

  useEffect(() => {
    const snapPoints = [0, 0.5, 1];

    const snapToPosition = (targetProgress) => {
      const container = motifContainerRef.current;
      if (!container) return;

      const scrollHeight = container.scrollHeight - container.clientHeight;
      const targetScrollTop = scrollHeight * targetProgress;

      isSnappingRef.current = true;

      container.scrollTo({
        top: targetScrollTop,
        behavior: "smooth",
      });

      moveMotifX(targetProgress);
      updateBackgroundColor(targetProgress);
      updateText(targetProgress);
      updateImage(targetProgress);
      updateIcon(targetProgress);

      setTimeout(() => {
        isSnappingRef.current = false;
        lastSnapPointRef.current = targetProgress;
      }, 500);
    };

    const moveMotifX = (progress) => {
      const motifImg = motifImgRef.current;
      if (!motifImg) return;

      let targetXValue = 0;
      if (progress === 0) targetXValue = 0;
      else if (progress === 0.5) targetXValue = 500;
      else if (progress === 1) targetXValue = 1000;

      motifImg.style.transition = "transform 0.8s ease";
      motifImg.style.transform = `translateX(${targetXValue}px)`;
    };

    const updateBackgroundColor = (progress) => {
      const container = motifContainerRef.current;
      if (!container) return;

      if (progress === 0) {
        container.style.backgroundColor = "#282828";
        setIsWhiteText(true);
      } else if (progress === 0.5) {
        container.style.backgroundColor = "#DBFF00";
        setIsWhiteText(false);
      } else if (progress === 1) {
        container.style.backgroundColor = "#fff";
        setIsWhiteText(false);
      }
    };

    const updateText = (progress) => {
      const textContainer = document.querySelector(".motif-text-container");

      requestAnimationFrame(() => {
        textContainer.classList.remove("fadeInUp");

        if (progress === 0) {
          setCurrentText({
            title: "점",
            subtitle: "DOT : 아이디어의 시작",
            content: `모든 창조는 하나의 작은 점에서 시작됩니다. 이 작은 점은 프로젝트의 핵심 아이디어로 자리 잡으며, 창조의 시작을 의미합니다. 기획자는 이 첫 점을 찍는 역할로서 전체적인 큰 그림을 염두에 두고 창의적인 아이디어를 바탕으로 프로젝트의 방향성과 개념을 세웁니다.`,
          });
        } else if (progress === 0.5) {
          setCurrentText({
            title: "선",
            subtitle: "LINE : 연결과 확장",
            content: `기획자가 찍은 점은 디자이너에 의해 선으로 이어집니다. 선은 단순한 연결을 넘어 아이디어를 확장하고 시각적 리듬과 흐름을 만들어냅니다. 디자이너는 기획에서 잡힌 아이디어의 흐름을 시각적으로 구현하며, 기획의 의도를 시각적 언어로 풀어냅니다.`,
          });
        } else if (progress === 1) {
          setCurrentText({
            title: "면",
            subtitle: "PLANE : 완성된 구조",
            content: `프로그래머는 디자이너가 만든 선을 면으로 채웁니다. 면은 디지털 미디어의 창조물을 상징하며, 점과 선으로 시작된 아이디어와 디자인은 프로그래밍을 통해 실제 구현되어 하나의 결과물로 탄생합니다.`,
          });
        }

        requestAnimationFrame(() => {
          textContainer.classList.add("fadeInUp");
        });
      });
    };

    const updateImage = (progress) => {
      if (progress === 0) {
        setCurrentImage(motif3);
      } else if (progress === 0.5) {
        setCurrentImage(motif2);
      } else if (progress === 1) {
        setCurrentImage(motif1);
      }
    };

    const updateIcon = (progress) => {
      if (progress === 0) {
        setCurrentIcon(dot);
      } else if (progress === 0.5) {
        setCurrentIcon(line);
      } else if (progress === 1) {
        setCurrentIcon(plane);
      }
    };

    const handleScroll = () => {
      if (isSnappingRef.current) return;

      const container = motifContainerRef.current;
      const scrollTop = container.scrollTop;
      const scrollHeight = container.scrollHeight - container.clientHeight;
      const scrollProgress = scrollTop / scrollHeight;

      const currentSnapIndex = snapPoints.indexOf(lastSnapPointRef.current);
      if (currentSnapIndex === -1) return;

      const threshold = 0.1;

      if (
        scrollProgress > lastSnapPointRef.current + threshold &&
        currentSnapIndex < snapPoints.length - 1
      ) {
        snapToPosition(snapPoints[currentSnapIndex + 1]);
      } else if (
        scrollProgress < lastSnapPointRef.current - threshold &&
        currentSnapIndex > 0
      ) {
        snapToPosition(snapPoints[currentSnapIndex - 1]);
      }
    };

    const container = motifContainerRef.current;
    container.style.backgroundColor = "#282828"; // 초기 배경색 설정
    container.addEventListener("scroll", handleScroll);

    return () => {
      container.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    const motifBg = document.querySelector(".motifbg");
    const motifSection = document.querySelector(".design-motif-container");

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          motifBg.style.opacity = 0.3;
        } else {
          motifBg.style.opacity = 0;
        }
      },
      { threshold: 0.9 }
    );

    observer.observe(motifSection);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div className="design-motif-container">
      <div className="motif-bg-container">
        <img src="/assets/motif-bg.svg" className="motifbg" alt="Motif_bg" />
      </div>

      <div className="motif-img-container" ref={motifContainerRef}>
        <img
          src={currentImage}
          className="motifimg"
          alt="Motif"
          ref={motifImgRef}
        />
      </div>
      <div
        className={`motif-text-container ${isWhiteText ? "text-white" : ""}`}
      >
        <div className="motif-title">
          <h2>{currentText.title}</h2>
          <span>{currentText.subtitle}</span>
          <img src={currentIcon} alt="Dynamic icon" />
        </div>
        <p>{currentText.content}</p>
      </div>
    </div>
  );
};

export default DesignMotifDark;
