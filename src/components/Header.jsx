import React from "react";
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <nav style={{ padding: 16, borderBottom: "1px solid #eee", marginBottom: 24 }}>
      <Link to="/customers" style={{ marginRight: 16 }}>
        Customers
      </Link>
      <Link to="/vendors">Vendors</Link>
    </nav>
  );
}
