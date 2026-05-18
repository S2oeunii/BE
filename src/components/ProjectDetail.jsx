import React, { useEffect, useState, useRef } from "react";
import { useParams, Link } from "react-router-dom";
import pb from "@/utils/pocketbase";
import "@/styles/project-detail.css";
import xIcon from "/assets/x.svg";
import goIcon from "/assets/go.svg";
import ScrollDownButton from "@/components/ScrollDownButton";
import TeamStudents from "@/components/TeamStudents";
import { PacmanLoader } from "react-spinners";

const ProjectDetail = () => {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [teamStudents, setTeamStudents] = useState([]);
  const [teamProfileImages, setTeamProfileImages] = useState([]); // 팀 프로필 이미지
  const [loading, setLoading] = useState(true);

  const teamStudentsRef = useRef(null);

  useEffect(() => {
    document.querySelector("header")?.classList.add("hidden");
    document.querySelector("footer")?.classList.add("hidden");

    return () => {
      document.querySelector("header")?.classList.remove("hidden");
      document.querySelector("footer")?.classList.remove("hidden");
    };
  }, []);

  useEffect(() => {
    const fetchProject = async () => {
      try {
        const projectRecord = await pb.collection("projects").getOne(id, {
          expand: "team_student,team_profile", // 확장 필드 가져오기
        });

        console.log("Fetched project data:", projectRecord); // 디버깅용

        setProject(projectRecord);

        // 팀 학생 정보 매핑
        const students = projectRecord.expand.team_student.map((student) => ({
          id: student.id,
          name: student.name,
          major: student.major, // 전공
          role: student.role || "Unknown Role",
        }));

        setTeamStudents(students);

        // 팀 프로필 이미지 매핑
        const profileImages = projectRecord.team_profile || [];
        setTeamProfileImages(
          profileImages.map(
            (image) =>
              `${pb.baseUrl}/api/files/${projectRecord.collectionId}/${projectRecord.id}/${image}`
          )
        );
      } catch (error) {
        console.error("Error fetching project:", error);
      } finally {
        setTimeout(() => setLoading(false), 1500);
      }
    };

    fetchProject();
  }, [id]);

  if (loading)
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh", // 화면 전체 높이
        }}
      >
        <PacmanLoader color="#DBFF00" loading size={30} speedMultiplier={1} />
      </div>
    );

  const Project_URL = project.project_url;

  return (
    <>
      <Link to="/projects" className="project-x">
        <img src={xIcon} alt="Close" />
      </Link>
      <div className="project-detail">
        <div className="project-detail-main">
          <div className="img-container">
            <img
              src={
                project.project_img
                  ? pb.baseUrl +
                    `/api/files/${project.collectionId}/${project.id}/${project.project_img}`
                  : "/default-image.png"
              }
              alt={project.project_name}
              className="project-image"
              loading="lazy"
            />
            <button onClick={() => window.open(Project_URL, "_blank")}>
              <img src={goIcon} alt="Go Icon" />
            </button>
          </div>

          <div className="detail-explanation">
            <div className="project-field-container">
              <p className="project_field">{project.project_field}</p>
              <p className="project-team-detail">
                Team. {project.team || "Unknown Team"}
              </p>
            </div>
            <h1>{project.project_name}</h1>
            <p className="project-introduce-detail">
              {project.project_introduce}
            </p>
            <p>{project.project_explanation}</p>

            <div className="project-content">
              <p>
                <span className="project-kr">분야</span>{" "}
                {project.project_field_kr}
              </p>
              <p>
                <span>매체</span> {project.project_medium}
              </p>
              <p>
                <span>대상</span> {project.project_target}
              </p>
              <ScrollDownButton
                onClick={() =>
                  teamStudentsRef.current.scrollIntoView({ behavior: "smooth" })
                }
              />
            </div>
          </div>
        </div>

        {/* TeamStudents 컴포넌트 */}
        <div ref={teamStudentsRef}>
          <TeamStudents
            teamStudents={teamStudents}
            teamProfileImages={teamProfileImages}
            teamName={project.team} // 팀 이름 전달
          />
        </div>
      </div>
    </>
  );
};

export default ProjectDetail;
