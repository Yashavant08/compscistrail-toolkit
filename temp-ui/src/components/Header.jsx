import React from "react";

export default function Header({ region = "Global", onRegionChange }) {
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
      <div style={{ fontWeight: 700, fontSize: "1.15rem", color: "#0f172a" }}>
        CompSciTrail
      </div>

      <nav style={{ display: "flex", alignItems: "center", gap: "18px", fontSize: "0.92rem" }}>
        <a href="#overview" style={{ color: "#334155", textDecoration: "none" }}>Home</a>
        <a href="#regions" style={{ color: "#334155", textDecoration: "none" }}>Regions</a>
        <a href="#routes" style={{ color: "#334155", textDecoration: "none" }}>Curriculum</a>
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