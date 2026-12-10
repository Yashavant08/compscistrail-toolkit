import React from "react";

export default function Table({ columns = [], data = [], emptyMessage = "No records found." }) {
  return (
    <div style={{ overflowX: "auto", border: "1px solid #e2e8f0", borderRadius: "10px" }}>
      <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
        <thead style={{ backgroundColor: "#f1f5f9" }}>
          <tr>
            {columns.map((col) => (
              <th
                key={col.key}
                style={{
                  padding: "12px 14px",
                  fontSize: "0.82rem",
                  fontWeight: 700,
                  color: "#334155",
                  borderBottom: "1px solid #e2e8f0",
                }}
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length || 1}
                style={{ padding: "16px", textAlign: "center", color: "#64748b", fontSize: "0.9rem" }}
              >
                {emptyMessage}
              </td>
            </tr>
          ) : (
            data.map((row, idx) => (
              <tr key={row.id || idx} style={{ borderBottom: "1px solid #f1f5f9" }}>
                {columns.map((col) => (
                  <td key={col.key} style={{ padding: "12px 14px", fontSize: "0.9rem", color: "#1e293b" }}>
                    {col.render ? col.render(row) : row[col.key]}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}