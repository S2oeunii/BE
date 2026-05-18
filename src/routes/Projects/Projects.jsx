import React, { useEffect, useState, useRef } from "react";
import pb from "@/utils/pocketbase";
import { Link } from "react-router-dom";
import ProjectHeader from "@/components/ProjectHeader";
import { PacmanLoader } from "react-spinners";
import "./Projects.css";

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [isChecked, setIsChecked] = useState(true);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 760);
  const projectListRef = useRef(null);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 760);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const projectRecords = await pb.collection("projects").getFullList({
          expand: "team",
        });

        const sortedProjects = projectRecords.sort(
          (a, b) => (a.project_number || 0) - (b.project_number || 0)
        );

        setProjects(isChecked ? shuffleArray(sortedProjects) : sortedProjects);
      } catch (error) {
        console.error("Error fetching projects:", error);
      } finally {
        setTimeout(() => setLoading(false), 2000);
      }
    };
    fetchProjects();
  }, [isChecked]);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
  };

  const handleCheckboxChange = () => {
    setIsChecked((prev) => !prev);
    setProjects((prevProjects) =>
      isChecked
        ? [...prevProjects].sort(
            (a, b) => (a.project_number || 0) - (b.project_number || 0)
          )
        : shuffleArray(prevProjects)
    );
  };

  const shuffleArray = (array) => {
    return array.sort(() => Math.random() - 0.5);
  };

  const shouldAddEmptyDiv = () => Math.random() < 0.3;

  useEffect(() => {
    const handleWheel = (e) => {
      if (isChecked && !isMobile && projectListRef.current) {
        e.preventDefault();
        projectListRef.current.scrollLeft += e.deltaY;
      }
    };

    const observeList = () => {
      const projectList = projectListRef.current;

      if (projectList) {
        projectList.addEventListener("wheel", handleWheel, { passive: false });
      } else {
        setTimeout(observeList, 100); // 재시도
      }
    };

    observeList();

    return () => {
      if (projectListRef.current) {
        projectListRef.current.removeEventListener("wheel", handleWheel);
      }
    };
  }, [isChecked, isMobile]);

  if (loading) {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
        }}
      >
        <PacmanLoader color="#DBFF00" loading size={30} speedMultiplier={1} />
      </div>
    );
  }

  const filteredProjects = projects.filter((project) => {
    if (!isChecked) return true;
    return (
      selectedCategory === "ALL" || project.project_field === selectedCategory
    );
  });

  return (
    <div className="project-container">
      <ProjectHeader
        selectedCategory={selectedCategory}
        onCategoryChange={handleCategoryChange}
        isChecked={isChecked}
        onCheckboxChange={handleCheckboxChange}
      />
      <div className="project-main">
        <div
          className={`project-list ${isChecked && !isMobile ? "checked" : ""}`}
          ref={projectListRef}
        >
          {filteredProjects.map((project) => {
            const displayStyle =
              !isChecked &&
              selectedCategory !== "ALL" &&
              project.project_field !== selectedCategory
                ? { opacity: 0.1 }
                : { opacity: 1 };

            return (
              <React.Fragment key={`project-${project.id}`}>
                <Link to={`/projects/${project.id}`}>
                  <div className="project-item" style={displayStyle}>
                    {isChecked && (
                      <p className="project-field-above">
                        {project.project_field}
                      </p>
                    )}
                    <div className="thumbnail-container">
                      <img
                        src={
                          project.project_thumbnail
                            ? pb.baseUrl +
                              `/api/files/${project.collectionId}/${project.id}/${project.project_thumbnail}`
                            : "/default-thumbnail.png"
                        }
                        alt={project.project_name}
                        className={`project-thumbnail ${
                          isChecked ? "checked" : ""
                        }`}
                        loading="lazy"
                      />
                      <div
                        className="thumbnail-overlay"
                        style={{
                          backgroundColor: project.project_color || "#000",
                        }}
                      />
                      <div className="hover-logo">
                        <img
                          src={
                            pb.baseUrl +
                            `/api/files/${project.collectionId}/${project.id}/${project.project_logo}`
                          }
                          alt="Project Logo"
                          loading="lazy"
                        />
                        {isChecked && (
                          <p className="project-introduce-projects">
                            {project.project_introduce}
                          </p>
                        )}
                      </div>
                    </div>
                    {isChecked && (
                      <div className="below-gradient">
                        <p className="project-name-below">
                          <span>
                            {String(project.project_number || "0").padStart(
                              2,
                              "0"
                            )}
                          </span>{" "}
                          {project.project_name}
                        </p>
                      </div>
                    )}
                    {isMobile && (
                      <div className="project-info-mobile">
                        <p className="project-name">
                          <span>
                            {String(project.project_number || "0").padStart(
                              2,
                              "0"
                            )}
                          </span>{" "}
                          {project.project_name}
                        </p>

                        <div className="team-field">
                          <p className="project-field">
                            {project.project_field}
                          </p>
                          <p className="project-team">
                            | Team. {project.team || "Unknown Team"}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </Link>
                {!isChecked && shouldAddEmptyDiv() && (
                  <div className="project-item empty-item"></div>
                )}
              </React.Fragment>
            );
          })}
        </div>
        {!isChecked && (
          <ul className="project-names">
            {filteredProjects.map((project) => (
              <li key={project.id}>
                <span className="project-number">
                  {String(project.project_number || "0").padStart(2, "0")}
                </span>

                <Link to={`/projects/${project.id}`} className="project-link">
                  {project.project_name}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default Projects;
