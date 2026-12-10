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
    description: "Hardware, binary logic, operating systems, and basic networking.",
    path: "/curriculum/computing-fundamentals",
  },
  {
    id: 2,
    module: "Algorithms & Problem Solving",
    level: "Intermediate",
    description: "Flowcharts, data structures, sorting, and computational thinking.",
    path: "/curriculum/algorithms",
  },
  {
    id: 3,
    module: "Programming & Web Systems",
    level: "Intermediate",
    description: "Python, JavaScript, databases, and building modern web tools.",
    path: "/curriculum/programming-web",
  },
];

const DEFAULT_REGIONAL_NOTES = {
  Global: "Standard international computing science track aligned with universal CS fundamentals.",
  India: "Aligned with NEP computing guidelines, Python fundamentals, and practical lab tracks.",
  UK: "Structured around Key Stage computing strands: Computer Science, IT, and Digital Literacy.",
  US: "Mapped to K–12 CS Framework core concepts and AP Computer Science principles.",
};

export default function HomePage() {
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

  const tableColumns = [
    { key: "module", label: "Computing Track" },
    { key: "level", label: "Level" },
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
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", backgroundColor: "#ffffff" }}>
      <Header region={region} onRegionChange={setRegion} />

      <main style={{ flex: 1, maxWidth: "1040px", width: "100%", margin: "0 auto", padding: "32px 20px" }}>
        <section
          id="overview"
          style={{
            backgroundColor: "#f8fafc",
            border: "1px solid #e2e8f0",
            borderRadius: "12px",
            padding: "28px",
            marginBottom: "32px",
          }}
        >
          <span
            style={{
              display: "inline-block",
              backgroundColor: "#dbeafe",
              color: "#1e40af",
              fontSize: "0.78rem",
              fontWeight: 700,
              padding: "4px 10px",
              borderRadius: "999px",
              marginBottom: "12px",
            }}
          >
            OPEN COMPUTING SCIENCE TOOLKIT
          </span>
          <h1 style={{ margin: "0 0 12px 0", fontSize: "1.9rem", color: "#0f172a", textAlign: "left" }}>
            Structured Pathways into Computing Science
          </h1>
          <p style={{ margin: "0 0 20px 0", fontSize: "1rem", color: "#475569", lineHeight: 1.6, textAlign: "left" }}>
            CompSciTrail provides a clear, open overview of core computing concepts, region-aware
            curriculum mappings, and direct learning routes for students and educators.
          </p>
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", alignItems: "center" }}>
            <Button
              variant="primary"
              onClick={() => document.getElementById("routes")?.scrollIntoView({ behavior: "smooth" })}
            >
              Browse Computing Routes
            </Button>
            <Button
              variant="secondary"
              onClick={() => document.getElementById("regions")?.scrollIntoView({ behavior: "smooth" })}
            >
              Choose Region ({region})
            </Button>
            <span style={{ fontSize: "0.8rem", color: "#64748b" }}>
              Data source: {apiConnected ? "Backend API" : "Local Fallback"}
            </span>
          </div>
        </section>

        <section id="regions" style={{ marginBottom: "36px" }}>
          <h2 style={{ fontSize: "1.3rem", color: "#0f172a", marginBottom: "8px", textAlign: "left" }}>
            Regional Curriculum Context
          </h2>
          <p style={{ fontSize: "0.92rem", color: "#64748b", marginBottom: "16px", textAlign: "left" }}>
            Select a region to tailor curriculum pathways and reference standards:
          </p>

          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginBottom: "14px" }}>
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

          <div
            style={{
              padding: "14px 18px",
              borderRadius: "8px",
              backgroundColor: "#eff6ff",
              border: "1px solid #bfdbfe",
              color: "#1e3a8a",
              fontSize: "0.92rem",
              textAlign: "left",
            }}
          >
            <strong>Active Region ({region}):</strong> {activeRegionNote}
          </div>
        </section>

        <section id="routes">
          <h2 style={{ fontSize: "1.3rem", color: "#0f172a", marginBottom: "8px", textAlign: "left" }}>
            Routes into Computing Content
          </h2>
          <p style={{ fontSize: "0.92rem", color: "#64748b", marginBottom: "16px", textAlign: "left" }}>
            Jump directly into core subject tracks below:
          </p>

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
            <p style={{ marginTop: 0, color: "#334155", fontSize: "0.94rem" }}>
              {selectedRoute.description}
            </p>
            <p style={{ fontSize: "0.86rem", color: "#64748b" }}>
              <strong>Target Region:</strong> {region} <br />
              <strong>Route Path:</strong> <code>{selectedRoute.path}</code>
            </p>
            <div style={{ marginTop: "16px", display: "flex", justifyContent: "flex-end" }}>
              <Button variant="primary" onClick={() => setSelectedRoute(null)}>
                Continue to Module
              </Button>
            </div>
          </div>
        )}
      </Dialog>

      <Footer />
    </div>
  );
}