import React from "react";

export default function Header({
  region = "Global",
  onRegionChange,
  activePage = "home",
  onNavigate,
}) {
  const handleHomeClick = (e) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate("home");
    } else {
      document.getElementById("overview")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleRegionsClick = (e) => {
    e.preventDefault();
    if (activePage !== "home" && onNavigate) {
      onNavigate("home");
      setTimeout(() => {
        document.getElementById("regions")?.scrollIntoView({ behavior: "smooth" });
      }, 60);
    } else {
      document.getElementById("regions")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleCurriculumClick = (e) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate("curriculum");
    }
  };

  return (
    <header
      style={{
        backgroundColor: "#ffffff",
        borderBottom: "1px solid #e2e8f0",
        padding: "14px 24px",
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "12px",
      }}
    >
      <div
        onClick={handleHomeClick}
        style={{
          fontWeight: 700,
          fontSize: "1.15rem",
          color: "#0f172a",
          cursor: "pointer",
        }}
      >
        CompSciTrail
      </div>

      <nav style={{ display: "flex", alignItems: "center", gap: "18px", fontSize: "0.92rem" }}>
        <a
          href="#overview"
          onClick={handleHomeClick}
          style={{
            color: activePage === "home" ? "#1d4ed8" : "#334155",
            fontWeight: activePage === "home" ? 700 : 500,
            textDecoration: "none",
          }}
        >
          Home
        </a>
        <a
          href="#regions"
          onClick={handleRegionsClick}
          style={{
            color: "#334155",
            fontWeight: 500,
            textDecoration: "none",
          }}
        >
          Regions
        </a>
        <a
          href="#curriculum"
          onClick={handleCurriculumClick}
          style={{
            color: activePage === "curriculum" ? "#1d4ed8" : "#334155",
            fontWeight: activePage === "curriculum" ? 700 : 500,
            textDecoration: "none",
          }}
        >
          Curriculum
        </a>
      </nav>

      <div>
        <select
          aria-label="Select region"
          value={region}
          onChange={(e) => onRegionChange && onRegionChange(e.target.value)}
          style={{
            padding: "6px 10px",
            borderRadius: "6px",
            border: "1px solid #cbd5e1",
            fontSize: "0.86rem",
          }}
        >
          <option value="Global">Global</option>
          <option value="India">India</option>
          <option value="UK">UK</option>
          <option value="US">US</option>
        </select>
      </div>
    </header>
  );
}