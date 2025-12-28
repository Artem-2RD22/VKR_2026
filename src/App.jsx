// Корневой компонент приложения. Описание маршрутов
import React, { useEffect } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import Login from "./pages/Login.jsx";
import Tickets from "./pages/Tickets.jsx";
import TicketNew from "./pages/TicketNew.jsx";
import TicketDetails from "./pages/TicketDetails.jsx";
import { ensureSeeded } from "./lib/storage.js";

export default function App() {
  useEffect(() => {
    ensureSeeded();
  }, []);

  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/tickets" element={<Tickets />} />
      <Route path="/tickets/new" element={<TicketNew />} />
      <Route path="/tickets/:id" element={<TicketDetails />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}
