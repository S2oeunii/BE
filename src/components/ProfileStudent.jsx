import React from "react";
import { getPbImageURL } from "@/utils/getPbImageURL";
import "@/styles/profile-student.css";
import designerIcon from "/assets/designer.svg";
import plannerIcon from "/assets/planner.svg";
import programmerIcon from "/assets/programmer.svg";

const ProfileStudent = ({ students, pb, showEmptySpaces }) => {
  return (
    <div className="profile-list">
      {students.map((student, index) => {
        const portfolioUrl = student.portfoilo || "";
        const majorUpperCase = student.major.toUpperCase();

        const getMajorIcon = () => {
          switch (majorUpperCase) {
            case "DESIGNER":
              return designerIcon;
            case "PLANNER":
              return plannerIcon;
            case "PROGRAMMER":
              return programmerIcon;
            default:
              return null;
          }
        };

        const majorIcon = getMajorIcon();

        const getResizedImageURL = (url, width, height) => {
          return `${url}?thumb=${width}x${height}`;
        };
        

        return (
          <React.Fragment key={student.id || index}>
            {showEmptySpaces && Math.random() < 0.25 && (
              <div className="profile-item empty-item"></div>
            )}

            <div className="profile-item">
              <div className="profile-img-wrapper">
                <img
                src={
                  student.profile_image
                    ? getResizedImageURL(getPbImageURL(pb.baseUrl, student, "profile_image"), 256, 256)
                    : "/default-profile.png"
                }
                className="profile-img"
                alt={`${student.name || "학생"} 프로필`}
                onError={(e) => (e.target.src = "/default-profile.png")}
                onClick={() => {
                  if (portfolioUrl) {
                    window.open(portfolioUrl, "_blank");
                  }
                }}
                style={{ cursor: "pointer" }}
                loading="lazy"
              />


                {/* 호버 시 아이콘을 표시 */}
                {majorIcon && (
                  <img
                    src={majorIcon}
                    alt={`${majorUpperCase} 아이콘`}
                    className="major-icon"
                    loading="lazy"
                  />
                )}
              </div>
              <p>{student.name}</p>
              <p>
                {student.expand?.team_id?.name || "팀 없음"} | {majorUpperCase}
              </p>
            </div>
          </React.Fragment>
        );
      })}
    </div>
  );
};

export default ProfileStudent;
