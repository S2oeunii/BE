import React, { useRef } from "react";
import "./Curriculum.css";
import roadmap from "./assets/roadmap.svg";
import dmd from "/assets/dmd.svg";
import ConvergenceSection from "./components/ConvergenceSection";
import ScrollDownButton from "@/components/ScrollDownButton";

const Curriculum = () => {
  const convergenceSectionRef = useRef(null);

  const handleScrollDownClick = () => {
    convergenceSectionRef.current.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="main-content">
      <section className="banner-section">
        <img src={dmd} className="dmd-icon" />
        <h2>DIGITAL MEDIA DESIGN</h2>
        <p className="banner-explanation">
          디지털미디어디자인과는 디자인과 과학기술, 그리고 미디어의 융합 교육과
          산업 수요를 반영한 스튜디오 중심의 <br />
          교육을 통해 디지털 미디어 산업의 창조적인 문화콘텐츠를 생산할 수 있는
          융합형 인재를 양성한다.
        </p>
        <ScrollDownButton onClick={handleScrollDownClick} />
      </section>

      <div ref={convergenceSectionRef}>
        <ConvergenceSection />
      </div>

      <div className="roadmapSection">
        <img src={roadmap} alt="로드맵" className="roadmap" />
      </div>
    </div>
  );
};

export default Curriculum;
