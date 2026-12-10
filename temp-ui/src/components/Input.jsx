import React from "react";

export default function Input({
  label,
  id,
  name,
  type = "text",
  value,
  onChange,
  placeholder = "",
  required = false,
  error = "",
}) {
  const inputId = id || name;

  return (
    <div style={{ marginBottom: "14px" }}>
      {label && (
        <label
          htmlFor={inputId}
          style={{
            display: "block",
            fontSize: "0.86rem",
            fontWeight: 600,
            marginBottom: "6px",
            color: "#1e293b",
          }}
        >
          {label} {required && <span style={{ color: "#dc2626" }}>*</span>}
        </label>
      )}
      <input
        id={inputId}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        style={{
          width: "100%",
          padding: "10px 12px",
          borderRadius: "8px",
          border: error ? "1px solid #dc2626" : "1px solid #cbd5e1",
          fontSize: "0.94rem",
          boxSizing: "border-box",
        }}
      />
      {error && (
        <small style={{ color: "#dc2626", display: "block", marginTop: "4px" }}>
          {error}
        </small>
      )}
    </div>
  );
}