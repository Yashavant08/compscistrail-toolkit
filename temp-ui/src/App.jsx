import React, { useState } from "react";
import HomePage from "./pages/HomePage";
import CurriculumPage from "./pages/CurriculumPage";

export default function App() {
  const [activeView, setActiveView] = useState("home");

  if (activeView === "curriculum") {
    return (
      <CurriculumPage
        activePage="curriculum"
        onNavigate={(target) => setActiveView(target)}
        onNavigateHome={() => setActiveView("home")}
      />
    );
  }

  return (
    <HomePage
      activePage="home"
      onNavigate={(target) => setActiveView(target)}
      onNavigateCurriculum={() => setActiveView("curriculum")}
    />
  );
}