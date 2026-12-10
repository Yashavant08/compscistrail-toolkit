import React from "react";

export default function Button({
  children,
  type = "button",
  variant = "primary",
  onClick,
  disabled = false,
  className = "",
}) {
const baseStyle = {
    padding: "10px 18px",
    borderRadius: "8px",
    fontSize: "0.92rem",
    fontWeight: 600,
    whiteSpace: "nowrap",
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.6 : 1,
    border: "1px solid transparent",
  };

  const variants = {
    primary: {
      backgroundColor: "#1d4ed8",
      color: "#ffffff",
      borderColor: "#1d4ed8",
    },
    secondary: {
      backgroundColor: "#f1f5f9",
      color: "#0f172a",
      borderColor: "#cbd5e1",
    },
    outline: {
      backgroundColor: "transparent",
      color: "#1d4ed8",
      borderColor: "#1d4ed8",
    },
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={className}
      style={{ ...baseStyle, ...(variants[variant] || variants.primary) }}
    >
      {children}
    </button>
  );
}