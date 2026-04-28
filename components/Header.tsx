import React from "react";

const Header: React.FC = () => {
  return (
    <header
      style={{
        backgroundColor: "#F0F7FF",
        color: "#1A3A5C",
        padding: "16px 24px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        boxShadow: "0 2px 6px rgba(0, 0, 0, 0.08)",
      }}
    >
      <h1 style={{ fontSize: "1.4rem", fontWeight: 700, margin: 0 }}>
        영수증 지출관리
      </h1>
      <nav style={{ display: "flex", gap: "20px" }}>
        <a href="/" style={{ color: "#1A3A5C", textDecoration: "none", fontWeight: 500 }}>
          홈
        </a>
        <a href="/history" style={{ color: "#1A3A5C", textDecoration: "none", fontWeight: 500 }}>
          내역
        </a>
        <a href="/stats" style={{ color: "#1A3A5C", textDecoration: "none", fontWeight: 500 }}>
          통계
        </a>
      </nav>
    </header>
  );
};

export default Header;
