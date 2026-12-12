import React, { useEffect, useMemo, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Button from "../components/Button";
import Input from "../components/Input";
import Table from "../components/Table";
import Dialog from "../components/Dialog";
import { fetchCurriculumCourses } from "../services/api";

const CURRICULUM_OVERVIEW_BY_REGION = {
  Global: {
    title: "Global Computing Science Curriculum",
    summary:
      "An open overview of foundational computing science concepts, algorithmic thinking, and structured course pathways.",
    highlights: ["Computational Thinking", "Algorithms & Logic", "Foundational Systems"],
  },
  India: {
    title: "India Regional Computing Curriculum",
    summary:
      "Structured around core computing literacy, Python problem solving, and practical lab tracks.",
    highlights: ["NEP Computing Alignment", "Python Fundamentals", "Lab & Project Track"],
  },
  UK: {
    title: "UK Computing Curriculum Overview",
    summary:
      "Focused on core computer science principles, logic, data representation, and software building blocks.",
    highlights: ["Computer Science Core", "Data & Logic", "Programming Practice"],
  },
  US: {
    title: "US Computing Science Pathways",
    summary:
      "Covers core computing concepts, abstraction, problem decomposition, and foundational programming.",
    highlights: ["Algorithms & Abstraction", "Computing Systems", "Foundations of Code"],
  },
};

const FALLBACK_COURSES_PART_1 = [
  {
    id: 1,
    code: "CS-101",
    title: "Introduction to Computing & Binary Systems",
    level: "Beginner",
    duration: "4 Weeks",
    regions: ["Global", "India", "UK", "US"],
    description: "Hardware basics, binary/hex representation, operating systems, and structured problem solving.",
  },
  {
    id: 2,
    code: "CS-102",
    title: "Algorithms, Flowcharts & Core Data Structures",
    level: "Beginner",
    duration: "6 Weeks",
    regions: ["Global", "India", "UK", "US"],
    description: "Flowcharts, arrays, lists, searching, sorting, and computational thinking basics.",
  },
  {
    id: 3,
    code: "CS-103",
    title: "Programming Foundations with Python",
    level: "Intermediate",
    duration: "6 Weeks",
    regions: ["Global", "India", "US"],
    description: "Variables, conditions, loops, functions, modules, and clean coding fundamentals.",
  },
  {
    id: 4,
    code: "CS-104",
    title: "Web Fundamentals & Data Representation",
    level: "Intermediate",
    duration: "5 Weeks",
    regions: ["Global", "India", "UK", "US"],
    description: "Structured data, JSON/APIs, and how modern web applications organize information.",
  },
];

export default function CurriculumPage({ activePage = "curriculum", onNavigate, onNavigateHome }) {
  const [region, setRegion] = useState("Global");
  const [level, setLevel] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [courses, setCourses] = useState(FALLBACK_COURSES_PART_1);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [apiConnected, setApiConnected] = useState(false);

  useEffect(() => {
    let active = true;

    async function loadCurriculum() {
      const data = await fetchCurriculumCourses(region, level);
      if (!active) return;

      if (data && Array.isArray(data.courses)) {
        setApiConnected(true);
        setCourses(data.courses);
      } else {
        setApiConnected(false);
        const filteredLocal = FALLBACK_COURSES_PART_1.filter((item) => {
          const matchesRegion = region === "All" || item.regions.includes(region);
          const matchesLevel = level === "All" || item.level === level;
          return matchesRegion && matchesLevel;
        });
        setCourses(filteredLocal);
      }
    }

    loadCurriculum();
    return () => {
      active = false;
    };
  }, [region, level]);

  const visibleCourses = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return courses;
    return courses.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.code.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q)
    );
  }, [courses, searchQuery]);

  const overview =
    CURRICULUM_OVERVIEW_BY_REGION[region] || CURRICULUM_OVERVIEW_BY_REGION.Global;

  const columns = [
    { key: "code", label: "Code" },
    { key: "title", label: "Course Title" },
    { key: "level", label: "Level" },
    { key: "duration", label: "Duration" },
    {
      key: "actions",
      label: "Details",
      render: (row) => (
        <Button variant="outline" onClick={() => setSelectedCourse(row)}>
          View Syllabus
        </Button>
      ),
    },
  ];

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", backgroundColor: "#ffffff" }}>
      <Header
        region={region}
        onRegionChange={setRegion}
        activePage={activePage}
        onNavigate={onNavigate}
      />

      <main style={{ flex: 1, maxWidth: "1040px", width: "100%", margin: "0 auto", padding: "32px 20px" }}>
        <div style={{ marginBottom: "20px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "10px" }}>
          <span style={{ fontSize: "0.8rem", color: "#64748b" }}>
            Curriculum Part 1 • Source: {apiConnected ? "Backend API" : "Local Fallback"}
          </span>
          {onNavigateHome && (
            <Button variant="secondary" onClick={onNavigateHome}>
              Back to Home
            </Button>
          )}
        </div>

        <section
          style={{
            backgroundColor: "#f8fafc",
            border: "1px solid #e2e8f0",
            borderRadius: "12px",
            padding: "24px",
            marginBottom: "28px",
          }}
        >
          <span
            style={{
              display: "inline-block",
              backgroundColor: "#e0f2fe",
              color: "#0369a1",
              fontSize: "0.76rem",
              fontWeight: 700,
              padding: "4px 10px",
              borderRadius: "999px",
              marginBottom: "10px",
            }}
          >
            CURRICULUM OVERVIEW
          </span>
          <h1 style={{ margin: "0 0 10px 0", fontSize: "1.7rem", color: "#0f172a" }}>
            {overview.title}
          </h1>
          <p style={{ margin: "0 0 16px 0", color: "#475569", lineHeight: 1.6 }}>
            {overview.summary}
          </p>

          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "16px" }}>
            {Object.keys(CURRICULUM_OVERVIEW_BY_REGION).map((reg) => (
              <Button
                key={reg}
                variant={region === reg ? "primary" : "secondary"}
                onClick={() => setRegion(reg)}
              >
                {reg}
              </Button>
            ))}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "12px" }}>
            {overview.highlights.map((item) => (
              <div
                key={item}
                style={{
                  backgroundColor: "#ffffff",
                  border: "1px solid #e2e8f0",
                  borderRadius: "8px",
                  padding: "12px 14px",
                  fontSize: "0.88rem",
                  fontWeight: 600,
                  color: "#1e293b",
                }}
              >
                {item}
              </div>
            ))}
          </div>
        </section>

        <section>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "12px", marginBottom: "16px" }}>
            <div>
              <h2 style={{ margin: "0 0 4px 0", fontSize: "1.3rem", color: "#0f172a" }}>
                Course List (Part 1)
              </h2>
              <p style={{ margin: 0, fontSize: "0.9rem", color: "#64748b" }}>
                Available introductory and core computing courses for {region}.
              </p>
            </div>

            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
              {["All", "Beginner", "Intermediate"].map((lvl) => (
                <Button
                  key={lvl}
                  variant={level === lvl ? "primary" : "secondary"}
                  onClick={() => setLevel(lvl)}
                >
                  {lvl}
                </Button>
              ))}
            </div>
          </div>

          <div style={{ marginBottom: "16px", maxWidth: "340px" }}>
            <Input
              placeholder="Search course by title or code..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <Table columns={columns} data={visibleCourses} />
        </section>
      </main>

      <Dialog
        isOpen={Boolean(selectedCourse)}
        title={selectedCourse ? `${selectedCourse.code} — ${selectedCourse.title}` : ""}
        onClose={() => setSelectedCourse(null)}
      >
        {selectedCourse && (
          <div>
            <p style={{ marginTop: 0, color: "#334155", lineHeight: 1.55 }}>
              {selectedCourse.description}
            </p>
            <p style={{ fontSize: "0.86rem", color: "#64748b" }}>
              <strong>Level:</strong> {selectedCourse.level} <br />
              <strong>Duration:</strong> {selectedCourse.duration} <br />
              <strong>Regions:</strong> {selectedCourse.regions.join(", ")}
            </p>
            <div style={{ marginTop: "16px", display: "flex", justifyContent: "flex-end" }}>
              <Button variant="primary" onClick={() => setSelectedCourse(null)}>
                Close
              </Button>
            </div>
          </div>
        )}
      </Dialog>

      <Footer />
    </div>
  );
}