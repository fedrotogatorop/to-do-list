import React from "react";

const Button = ({
  children,
  onClick,
  variant = "primary",
  type = "button",
  className = "",
}) => {
  const baseStyle = {
    padding: "0.75rem 1.5rem",
    borderRadius: "12px",
    fontSize: "1rem",
    fontWeight: "600",
    transition: "var(--transition)",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    outline: "none",
  };

  const variants = {
    primary: {
      backgroundColor: "var(--accent-color)",
      color: "white",
      boxShadow: "0 4px 15px rgba(108, 92, 231, 0.3)",
    },
    danger: {
      backgroundColor: "transparent",
      color: "var(--danger-color)",
      border: "1px solid var(--danger-color)",
    },
    icon: {
      padding: "0.5rem",
      backgroundColor: "rgba(255,255,255,0.1)",
      color: "white",
      borderRadius: "50%",
      width: "40px",
      height: "40px",
    },
  };

  const mergedStyle = { ...baseStyle, ...variants[variant] };

  return (
    <button
      type={type}
      onClick={onClick}
      style={mergedStyle}
      className={`btn-${variant} ${className}`}
      onMouseOver={(e) => {
        if (variant === "primary")
          e.currentTarget.style.backgroundColor = "var(--accent-hover)";
        if (variant === "icon")
          e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.2)";
      }}
      onMouseOut={(e) => {
        if (variant === "primary")
          e.currentTarget.style.backgroundColor = "var(--accent-color)";
        if (variant === "icon")
          e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.1)";
      }}
    >
      {children}
    </button>
  );
};

export default Button;
