import React from "react";
import { createBrowserRouter, Outlet, Navigate } from "react-router-dom";
import Customers from "./routes/Customers";
import Vendors from "./routes/Vendors";
import Header from "./components/Header";

const Layout = () => (
  <>
    <Header />
    <Outlet />
  </>
);

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Navigate to="/customers" replace /> },
      { path: "customers", element: <Customers /> },
      { path: "vendors", element: <Vendors /> },
    ],
  },
]);
