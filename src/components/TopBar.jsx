// Верхняя панель навигации и выход из системы
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { clearSession, getSession } from "../lib/storage.js";

export default function TopBar() {
  const nav = useNavigate();
  const session = getSession();

  const logout = () => {
    clearSession();
    nav("/login");
  };

  return (
    <div className="topbar">
      <div className="row" style={{ alignItems: "center", gap: 10 }}>
        <div className="badge">
          <strong>HelpDesk</strong>
        </div>
        {session ? (
          <div className="badge">
            <span>{session.role === "agent" ? "Техник" : "Сотрудник"}</span>
            <span className="muted">•</span>
            <span>{session.name}</span>
          </div>
        ) : null}
      </div>

      <div className="row" style={{ alignItems: "center", gap: 10 }}>
        <Link className="btn" to="/tickets">
          Заявки
        </Link>
        <Link className="btn primary" to="/tickets/new">
          Создать
        </Link>
        <button className="btn danger" onClick={logout}>
          Выйти
        </button>
      </div>
    </div>
  );
}
