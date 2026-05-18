import React, { useState, useEffect } from "react";
import "@/styles/team-students.css";

const TeamStudents = ({ teamStudents, teamProfileImages, teamName }) => {
  const [hoveredGridIndex, setHoveredGridIndex] = useState(null);
  const [isMobile, setIsMobile] = useState(false);
  const [gridMapping, setGridMapping] = useState([]);

  // 라임색 배경이 적용되는 그리드 인덱스
  const limeBackgroundIndices = [1, 3, 5, 7, 11, 13, 14];

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 760);
    };
    handleResize(); // 초기 실행
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (teamStudents.length > 0) {
      // 랜덤하게 limeBackgroundIndices와 학생 데이터를 매핑
      const shuffleArray = (array) => {
        const shuffled = [...array];
        for (let i = shuffled.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
      };

      const randomGridMapping = shuffleArray(limeBackgroundIndices).slice(
        0,
        teamStudents.length
      );

      setGridMapping(
        randomGridMapping.map((gridIndex, i) => ({
          gridIndex,
          student: teamStudents[i],
        }))
      );
    }
  }, [teamStudents]);

  return (
    <div
      className="team-students-container"
      style={{
        backgroundImage: `url(${
          hoveredGridIndex === null
            ? teamProfileImages[0] || "/default-background.png"
            : teamProfileImages[1] || "/hover-background.png"
        })`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        transition: "background-image 0.5s ease",
      }}
    >
      {isMobile ? (
        <div className="team-students-mobile">
          {/* 팀 사진 */}
          <div className="team-photo">
            <img
              src={teamProfileImages[0] || "/default-background.png"}
              alt="Team"
            />
          </div>
          {/* 팀 이름 표시 */}
          <h2>Team. {teamName || "Unknown Team"}</h2>
          {/* 팀 멤버 정보 */}
          <div className="student-group">
            <p className="group-title planner-title">기획</p>
            <p className="group-names">
              {teamStudents
                .filter((student) => student.major.toLowerCase() === "planner")
                .map((student) => student.name)
                .join(" ") || "-"}
            </p>
          </div>
          <div className="student-group">
            <p className="group-title designer-title">디자인</p>
            <p className="group-names">
              {teamStudents
                .filter((student) => student.major.toLowerCase() === "designer")
                .map((student) => student.name)
                .join(" ") || "-"}
            </p>
          </div>
          <div className="student-group">
            <p className="group-title developer-title">프로그래밍</p>
            <p className="group-names">
              {teamStudents
                .filter(
                  (student) => student.major.toLowerCase() === "programmer"
                )
                .map((student) => student.name)
                .join(" ") || "-"}
            </p>
          </div>
        </div>
      ) : (
        <div className="grid-box">
          {Array.from({ length: 15 }).map((_, index) => {
            const gridItem = gridMapping.find(
              (item) => item.gridIndex === index + 1
            );

            return (
              <div
                key={index}
                className={`grid grid${index + 1} ${
                  limeBackgroundIndices.includes(index + 1)
                    ? "highlighted-grid"
                    : ""
                }`}
                onMouseEnter={() =>
                  limeBackgroundIndices.includes(index + 1)
                    ? setHoveredGridIndex(index)
                    : setHoveredGridIndex(null)
                }
                onMouseLeave={() => setHoveredGridIndex(null)}
              >
                {gridItem && (
                  <>
                    <span className="line1">
                      {gridItem.student?.name || "Unknown Name"}
                    </span>
                    <span className="line2">
                      {gridItem.student?.major || "Unknown Major"}
                    </span>
                  </>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default TeamStudents;
