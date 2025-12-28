// Список заявок с фильтрацией и поиском
import React, { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import TopBar from "../components/TopBar.jsx";
import { getSession, getTickets } from "../lib/storage.js";
import { formatDate, statusPillClass } from "../lib/helpers.js";

export default function Tickets() {
  const nav = useNavigate();
  const session = getSession();

  const [q, setQ] = useState("");
  const [status, setStatus] = useState("Все");
  const [priority, setPriority] = useState("Все");

  const all = useMemo(() => getTickets(), []);

  const visible = useMemo(() => {
    if (!session) return [];
    let list = [...all];

    if (session.role === "user") {
      list = list.filter((t) => t.requesterId === session.id);
    }

    if (status !== "Все") list = list.filter((t) => t.status === status);
    if (priority !== "Все") list = list.filter((t) => t.priority === priority);

    const qq = q.trim().toLowerCase();
    if (qq) {
      list = list.filter((t) => {
        const s = `${t.id} ${t.title} ${t.category} ${t.location} ${t.assetTag} ${t.requesterName}`.toLowerCase();
        return s.includes(qq);
      });
    }

    list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    return list;
  }, [all, session, q, status, priority]);

  if (!session) {
    return (
      <div className="container">
        <div className="card">Сессия не найдена. Перейдите на <Link to="/login">вход</Link>.</div>
      </div>
    );
  }

  const title = session.role === "agent" ? "Все заявки" : "Мои заявки";

  return (
    <div className="container">
      <TopBar />

      <div className="card">
        <div className="split">
          <div>
            <div className="h1">{title}</div>
            <div className="muted">Всего: {visible.length}</div>
          </div>
          <div className="row" style={{ gap: 10, alignItems: "center" }}>
            <button className="btn" onClick={() => nav("/tickets/new")}>
              + Новая заявка
            </button>
          </div>
        </div>

        <div className="hr" />

        <div className="row" style={{ alignItems: "end" }}>
          <div className="col">
            <div className="field">
              <div className="label">Поиск</div>
              <input
                className="input"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="ID, тема, кабинет, инв. номер..."
              />
            </div>
          </div>

          <div className="col" style={{ maxWidth: 240 }}>
            <div className="field">
              <div className="label">Статус</div>
              <select className="select" value={status} onChange={(e) => setStatus(e.target.value)}>
                <option>Все</option>
                <option>Новая</option>
                <option>В работе</option>
                <option>Ожидает</option>
                <option>Закрыта</option>
              </select>
            </div>
          </div>

          <div className="col" style={{ maxWidth: 240 }}>
            <div className="field">
              <div className="label">Приоритет</div>
              <select className="select" value={priority} onChange={(e) => setPriority(e.target.value)}>
                <option>Все</option>
                <option>Низкий</option>
                <option>Средний</option>
                <option>Высокий</option>
              </select>
            </div>
          </div>
        </div>

        <div className="tableWrap" style={{ marginTop: 8 }}>
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Тема</th>
                <th>Категория</th>
                <th>Приоритет</th>
                <th>Статус</th>
                <th>Кабинет</th>
                <th>Техника</th>
                <th>Заявитель</th>
                <th>Исполнитель</th>
                <th>Создана</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((t) => (
                <tr key={t.id} style={{ cursor: "pointer" }} onClick={() => nav(`/tickets/${encodeURIComponent(t.id)}`)}>
                  <td><strong>{t.id}</strong></td>
                  <td>{t.title}</td>
                  <td>{t.category}</td>
                  <td>{t.priority}</td>
                  <td><span className={statusPillClass(t.status)}>{t.status}</span></td>
                  <td>{t.location}</td>
                  <td>{t.assetTag}</td>
                  <td>{t.requesterName}</td>
                  <td>{t.assigneeName || "—"}</td>
                  <td>{formatDate(t.createdAt)}</td>
                </tr>
              ))}
              {visible.length === 0 ? (
                <tr>
                  <td colSpan={10} className="muted" style={{ padding: 18 }}>
                    Ничего не найдено.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
