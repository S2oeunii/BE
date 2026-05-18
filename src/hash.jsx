import React, { lazy, Suspense } from "react";
import { HashRouter as Router, Routes, Route } from "react-router-dom";
import RootLayout from "@/components/RootLayout";

const ProjectDetail = lazy(() => import("@/components/ProjectDetail"));
const ClickerGame = lazy(() => import("@/routes/ClickerGame/ClickerGame.jsx"));
const Credit = lazy(() => import("@/routes/Credit/Credit.jsx"));
const Curriculum = lazy(() => import("@/routes/Curriculum/Curriculum.jsx"));
const GuestBook = lazy(() => import("@/routes/GuestBook/GuestBook.jsx"));
const Projects = lazy(() => import("@/routes/Projects/Projects.jsx"));
const RollingPaper = lazy(() => import("@/routes/RollingPaper/RollingPaper.jsx"));
const Students = lazy(() => import("@/routes/Students/Students.jsx"));
const MainHome = lazy(() => import("@/routes/MainHome/MainHome.jsx"));
const Test = lazy(() => import("@/test.jsx"));

const AppRouter = () => {
  return (
    <Router>
      <RootLayout>
        <Suspense fallback={<div>Loading...</div>}>
          <Routes>
            <Route path="/" element={<MainHome />} />
            <Route path="/projects/:id" element={<ProjectDetail />} />
            <Route path="/clickerGame" element={<ClickerGame />} />
            <Route path="/credit" element={<Credit />} />
            <Route path="/curriculum" element={<Curriculum />} />
            <Route path="/guestBook" element={<GuestBook />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/rollingPaper" element={<RollingPaper />} />
            <Route path="/students" element={<Students />} />
            <Route path="/test" element={<Test />} />
          </Routes>
        </Suspense>
      </RootLayout>
    </Router>
  );
};

export default AppRouter;
