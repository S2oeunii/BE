import React, { useEffect, useState } from "react";
import pb from "@/utils/pocketbase";
import ProfileHeader from "@/components/ProfileHeader";
import ProfileStudent from "@/components/ProfileStudent";
import { PacmanLoader } from "react-spinners";

const Students = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    const fetchStudentsAndTeams = async () => {
      try {
        const studentRecords = await pb.collection("students").getFullList({
          expand: "team_id",
        });

        const shuffledStudents = studentRecords.sort(() => Math.random() - 0.5);
        setStudents(shuffledStudents);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setTimeout(() => setLoading(false), 2000);
      }
    };
    fetchStudentsAndTeams();
  }, []);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
  };

  const handleSearchChange = (term) => {
    setSearchTerm(term);
  };

  const handleStudentAdded = (newStudent) => {
    setStudents((prev) => [...prev, newStudent]);
    setShowForm(false);
  };

  const filteredStudents = students.filter((student) => {
    const matchesCategory =
      selectedCategory === "All" ||
      student.major.toLowerCase() === selectedCategory.toLowerCase();
    const matchesSearch =
      student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (student.expand?.team_id?.name || "")
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  if (loading) {
    return (
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh" }}>
        <PacmanLoader color="#DBFF00" loading size={30} speedMultiplier={1} />
      </div>
    );
  }

  return (
    <div>
      <ProfileHeader
        selectedCategory={selectedCategory}
        onCategoryChange={handleCategoryChange}
        searchTerm={searchTerm}
        onSearchChange={handleSearchChange}
      />
      <ProfileStudent
        students={filteredStudents}
        pb={pb}
        showEmptySpaces={selectedCategory === "All"}
      />
    </div>
  );
};

export default Students;
