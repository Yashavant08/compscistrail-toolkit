import React from "react";

export default function Footer() {
  return (
    <footer
      style={{
        backgroundColor: "#f8fafc",
        borderTop: "1px solid #e2e8f0",
        padding: "20px 24px",
        marginTop: "40px",
        fontSize: "0.86rem",
        color: "#64748b",
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "space-between",
        gap: "10px",
      }}
    >
      <span>&copy; {new Date().getFullYear()} CompSciTrail — Computing Science Toolkit</span>
      <span>Public Curriculum &amp; Learning Routes</span>
    </footer>
  );
}