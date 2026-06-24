import { Link } from "@tanstack/react-router";
import { ReactNode } from "react";
import "./SpaceButton.css";

export function SpaceButton({ to, children, className = "" }: { to?: string; children: ReactNode; className?: string }) {
  const content = (
    <>
      <strong>{children}</strong>
      <div className="space-btn-container-stars">
        <div className="space-btn-stars"></div>
      </div>
      <div className="space-btn-glow">
        <div className="space-btn-circle"></div>
        <div className="space-btn-circle"></div>
      </div>
    </>
  );

  const buttonClasses = `space-btn ${className}`;

  if (to) {
    return (
      <Link to={to} className={buttonClasses}>
        {content}
      </Link>
    );
  }

  return (
    <button className={buttonClasses}>
      {content}
    </button>
  );
}
