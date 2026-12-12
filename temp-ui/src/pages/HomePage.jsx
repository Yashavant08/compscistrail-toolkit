import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Button from "../components/Button";
import Table from "../components/Table";
import Dialog from "../components/Dialog";
import { fetchHomeOverview } from "../services/api";

const DEFAULT_ROUTES = [
  {
    id: 1,
    module: "Computing Fundamentals",
    level: "Beginner",
    duration: "4 Weeks",
    description: "Hardware architecture, binary logic, operating systems, and basic networking.",
    path: "/curriculum/computing-fundamentals",
  },
  {
    id: 2,
    module: "Algorithms & Problem Solving",
    level: "Intermediate",
    duration: "6 Weeks",
    description: "Flowcharts, core data structures, searching, sorting, and computational thinking.",
    path: "/curriculum/algorithms",
  },
  {
    id: 3,
    module: "Programming & Web Systems",
    level: "Intermediate",
    duration: "6 Weeks",
    description: "Python, JavaScript, structured data, APIs, and building modern web tools.",
    path: "/curriculum/programming-web",
  },
];

const DEFAULT_REGIONAL_NOTES = {
  Global: "Standard international computing science track aligned with universal CS fundamentals.",
  India: "Aligned with NEP computing guidelines, Python fundamentals, and practical lab tracks.",
  UK: "Structured around Key Stage computing strands: Computer Science, IT, and Digital Literacy.",
  US: "Mapped to K–12 CS Framework core concepts and AP Computer Science principles.",
};

const QUICK_HIGHLIGHTS = [
  { label: "Core Tracks", value: "3 Pathways", subtext: "Beginner to Intermediate" },
  { label: "Regional Standards", value: "4 Regions", subtext: "Global, India, UK & US" },
  { label: "Curriculum Part 1", value: "4 Courses", subtext: "Structured open syllabus" },
];

export default function HomePage({
  activePage = "home",
  onNavigate,
  onNavigateCurriculum,
}) {
  const [region, setRegion] = useState("Global");
  const [selectedRoute, setSelectedRoute] = useState(null);
  const [routes, setRoutes] = useState(DEFAULT_ROUTES);
  const [regionalNotes, setRegionalNotes] = useState(DEFAULT_REGIONAL_NOTES);
  const [apiConnected, setApiConnected] = useState(false);

  useEffect(() => {
    let active = true;

    async function loadHomeData() {
      const data = await fetchHomeOverview(region);
      if (!active || !data) {
        if (active) setApiConnected(false);
        return;
      }

      setApiConnected(true);
      if (Array.isArray(data.routes) && data.routes.length > 0) {
        setRoutes(data.routes);
      }
      if (data.regional_notes && typeof data.regional_notes === "object") {
        setRegionalNotes((prev) => ({ ...prev, ...data.regional_notes }));
      }
    }

    loadHomeData();
    return () => {
      active = false;
    };
  }, [region]);

  const openCurriculum = () => {
    if (onNavigateCurriculum) {
      onNavigateCurriculum();
    } else if (onNavigate) {
      onNavigate("curriculum");
    }
  };

  const tableColumns = [
    { key: "module", label: "Computing Track" },
    {
      key: "level",
      label: "Level",
      render: (row) => (
        <span
          style={{
            display: "inline-block",
            padding: "3px 10px",
            borderRadius: "999px",
            fontSize: "0.78rem",
            fontWeight: 600,
            backgroundColor: row.level === "Beginner" ? "#dcfce7" : "#e0e7ff",
            color: row.level === "Beginner" ? "#166534" : "#3730a3",
          }}
        >
          {row.level}
        </span>
      ),
    },
    { key: "description", label: "Overview" },
    {
      key: "action",
      label: "Route",
      render: (row) => (
        <Button variant="outline" onClick={() => setSelectedRoute(row)}>
          Explore Route
        </Button>
      ),
    },
  ];

  const activeRegionNote =
    regionalNotes[region] ||
    "Standard computing curriculum context selected for your current region.";

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", backgroundColor: "#f8fafc" }}>
      <Header
        region={region}
        onRegionChange={setRegion}
        activePage={activePage}
        onNavigate={onNavigate}
      />

      <main style={{ flex: 1, maxWidth: "1080px", width: "100%", margin: "0 auto", padding: "36px 20px" }}>
        {/* Hero Overview Card */}
        <section
          id="overview"
          style={{
            background: "linear-gradient(135deg, #ffffff 0%, #eff6ff 100%)",
            border: "1px solid #dbeafe",
            borderRadius: "16px",
            padding: "32px",
            marginBottom: "28px",
            boxShadow: "0 4px 16px rgba(15, 23, 42, 0.04)",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "10px", marginBottom: "14px" }}>
            <span
              style={{
                display: "inline-block",
                backgroundColor: "#dbeafe",
                color: "#1e40af",
                fontSize: "0.75rem",
                fontWeight: 700,
                letterSpacing: "0.04em",
                padding: "5px 12px",
                borderRadius: "999px",
              }}
            >
              OPEN COMPUTING SCIENCE TOOLKIT
            </span>

            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                fontSize: "0.8rem",
                fontWeight: 600,
                color: apiConnected ? "#15803d" : "#475569",
                backgroundColor: apiConnected ? "#dcfce7" : "#f1f5f9",
                padding: "4px 10px",
                borderRadius: "999px",
              }}
            >
              <span
                style={{
                  width: "7px",
                  height: "7px",
                  borderRadius: "50%",
                  backgroundColor: apiConnected ? "#16a34a" : "#64748b",
                }}
              />
              {apiConnected ? "Live Backend Connected" : "Local Fallback Mode"}
            </span>
          </div>

          <h1 style={{ margin: "0 0 12px 0", fontSize: "2rem", lineHeight: 1.25, color: "#0f172a", textAlign: "left" }}>
            Structured Pathways into Computing Science
          </h1>
          <p style={{ margin: "0 0 22px 0", fontSize: "1.02rem", color: "#475569", lineHeight: 1.65, maxWidth: "760px", textAlign: "left" }}>
            CompSciTrail provides a clear, open overview of core computing concepts, region-aware
            curriculum mappings, and direct learning routes for students and educators.
          </p>

          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", alignItems: "center" }}>
            <Button variant="primary" onClick={openCurriculum}>
              Explore Full Curriculum (Part 1)
            </Button>
            <Button
              variant="secondary"
              onClick={() => document.getElementById("routes")?.scrollIntoView({ behavior: "smooth" })}
            >
              Browse Computing Routes
            </Button>
          </div>
        </section>

        {/* Quick Overview Metrics */}
        <section
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "16px",
            marginBottom: "28px",
          }}
        >
          {QUICK_HIGHLIGHTS.map((item) => (
            <div
              key={item.label}
              style={{
                backgroundColor: "#ffffff",
                border: "1px solid #e2e8f0",
                borderRadius: "12px",
                padding: "18px 20px",
                textAlign: "left",
              }}
            >
              <div style={{ fontSize: "0.8rem", fontWeight: 600, color: "#64748b", marginBottom: "4px" }}>
                {item.label}
              </div>
              <div style={{ fontSize: "1.35rem", fontWeight: 700, color: "#0f172a", marginBottom: "2px" }}>
                {item.value}
              </div>
              <div style={{ fontSize: "0.82rem", color: "#475569" }}>{item.subtext}</div>
            </div>
          ))}
        </section>

        {/* Regional Curriculum Context */}
        <section
          id="regions"
          style={{
            backgroundColor: "#ffffff",
            border: "1px solid #e2e8f0",
            borderRadius: "14px",
            padding: "24px",
            marginBottom: "28px",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px", marginBottom: "14px" }}>
            <div>
              <h2 style={{ fontSize: "1.25rem", color: "#0f172a", margin: "0 0 4px 0", textAlign: "left" }}>
                Regional Curriculum Context
              </h2>
              <p style={{ fontSize: "0.9rem", color: "#64748b", margin: 0, textAlign: "left" }}>
                Select a region to tailor curriculum pathways and reference standards:
              </p>
            </div>

            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
              {Object.keys(regionalNotes).map((reg) => (
                <Button
                  key={reg}
                  variant={region === reg ? "primary" : "secondary"}
                  onClick={() => setRegion(reg)}
                >
                  {reg}
                </Button>
              ))}
            </div>
          </div>

          <div
            style={{
              padding: "14px 18px",
              borderRadius: "10px",
              backgroundColor: "#eff6ff",
              border: "1px solid #bfdbfe",
              color: "#1e3a8a",
              fontSize: "0.93rem",
              lineHeight: 1.5,
              textAlign: "left",
            }}
          >
            <strong>Active Region ({region}):</strong> {activeRegionNote}
          </div>
        </section>

        {/* Routes into Computing Content */}
        <section
          id="routes"
          style={{
            backgroundColor: "#ffffff",
            border: "1px solid #e2e8f0",
            borderRadius: "14px",
            padding: "24px",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px", marginBottom: "16px" }}>
            <div>
              <h2 style={{ fontSize: "1.25rem", color: "#0f172a", margin: "0 0 4px 0", textAlign: "left" }}>
                Routes into Computing Content
              </h2>
              <p style={{ fontSize: "0.9rem", color: "#64748b", margin: 0, textAlign: "left" }}>
                Jump directly into core subject tracks or open the full course catalog:
              </p>
            </div>
            <Button variant="outline" onClick={openCurriculum}>
              View All Courses →
            </Button>
          </div>

          <Table columns={tableColumns} data={routes} />
        </section>
      </main>

      <Dialog
        isOpen={Boolean(selectedRoute)}
        title={selectedRoute ? selectedRoute.module : ""}
        onClose={() => setSelectedRoute(null)}
      >
        {selectedRoute && (
          <div>
            <p style={{ marginTop: 0, color: "#334155", fontSize: "0.95rem", lineHeight: 1.6 }}>
              {selectedRoute.description}
            </p>
            <div
              style={{
                backgroundColor: "#f8fafc",
                border: "1px solid #e2e8f0",
                borderRadius: "8px",
                padding: "12px",
                fontSize: "0.86rem",
                color: "#475569",
              }}
            >
              <strong>Target Region:</strong> {region} <br />
              <strong>Level:</strong> {selectedRoute.level} <br />
              <strong>Route Path:</strong> <code>{selectedRoute.path}</code>
            </div>
            <div style={{ marginTop: "18px", display: "flex", justifyContent: "flex-end", gap: "10px" }}>
              <Button variant="secondary" onClick={() => setSelectedRoute(null)}>
                Close
              </Button>
              <Button
                variant="primary"
                onClick={() => {
                  setSelectedRoute(null);
                  openCurriculum();
                }}
              >
                Open Curriculum
              </Button>
            </div>
          </div>
        )}
      </Dialog>

      <Footer />
    </div>
  );
}