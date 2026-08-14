import React from "react";

export const Logo = ({ className = "h-11" }) => {
  return (
    <img
      src="/angoapps-logo.png"
      alt="AngoAPPS — Soluções Digitais"
      className={`w-auto ${className}`}
      data-testid="brand-logo"
      loading="eager"
    />
  );
};
