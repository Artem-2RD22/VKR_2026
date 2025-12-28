// Карточка заявки и её обработка техником
import React, { useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import TopBar from "../components/TopBar.jsx";
import { META } from "../data/seed.js";
import { getSession, getTickets, saveTickets } from "../lib/storage.js";
import { formatDate, isoNow, statusPillClass } from "../lib/helpers.js";

export default function TicketDetails() {
  const nav = useNavigate();
  const { id } = useParams();
  const session = getSession();
  const all = useMemo(() => getTickets(), []);
  const ticket = useMemo(() => all.find((t) => t.id === id), [all, id]);

  const [status, setStatus] = useState(ticket?.status || "Новая");
  const [assigneeName, setAssigneeName] = useState(ticket?.assigneeName || "");
  const [note, setNote] = useState(ticket?.lastNote || "");

  if (!session) {
    return (
      <div className="container">
        <div className="card">Сессия не найдена. Перейдите на <Link to="/login">вход</Link>.</div>
      </div>
    );
  }

  if (!ticket) {
    return (
      <div className="container">
        <TopBar />
        <div className="card">
          Заявка не найдена. <Link to="/tickets">Вернуться к списку</Link>
        </div>
      </div>
    );
  }

  const canSee =
    session.role === "agent" || (session.role === "user" && ticket.requesterId === session.id);

  if (!canSee) {
    return (
      <div className="container">
        <TopBar />
        <div className="card">
          Нет доступа к этой заявке. <Link to="/tickets">Вернуться к списку</Link>
        </div>
      </div>
    );
  }

  const isAgent = session.role === "agent";

  const save = () => {
    const next = all.map((t) => {
      if (t.id !== ticket.id) return t;

      const closing = status === "Закрыта" && t.status !== "Закрыта";
      return {
        ...t,
        status,
        assigneeId: isAgent ? session.id : t.assigneeId,
        assigneeName: isAgent ? (assigneeName.trim() || session.name) : t.assigneeName,
        lastNote: note.trim(),
        closedAt: closing ? isoNow() : t.closedAt
      };
    });

    saveTickets(next);
    nav("/tickets");
  };

  const takeToMe = () => {
    if (!isAgent) return;
    setAssigneeName(session.name);
    setStatus("В работе");
  };

  return (
    <div className="container">
      <TopBar />

      <div className="card">
        <div className="split">
          <div>
            <div className="h1">
              {ticket.id}: {ticket.title}
            </div>
            <div className="row" style={{ gap: 10 }}>
              <span className={statusPillClass(ticket.status)}>{ticket.status}</span>
              <span className="badge">
                <span className="muted">Приоритет:</span> <strong>{ticket.priority}</strong>
              </span>
              <span className="badge">
                <span className="muted">Категория:</span> <strong>{ticket.category}</strong>
              </span>
            </div>
          </div>
          <div className="row" style={{ gap: 10 }}>
            <Link className="btn" to="/tickets">
              Назад
            </Link>
            {isAgent ? (
              <button className="btn" onClick={takeToMe}>
                Взять в работу
              </button>
            ) : null}
            {isAgent ? (
              <button className="btn primary" onClick={save}>
                Сохранить
              </button>
            ) : null}
          </div>
        </div>

        <div className="hr" />

        <div className="row">
          <div className="col">
            <div className="h2">Описание</div>
            <div style={{ whiteSpace: "pre-wrap", lineHeight: 1.55 }}>
              {ticket.description}
            </div>

            <div className="hr" />

            <div className="h2">Детали</div>
            <div className="row">
              <div className="badge">
                <span className="muted">Заявитель:</span> <strong>{ticket.requesterName}</strong>
              </div>
              <div className="badge">
                <span className="muted">Кабинет:</span> <strong>{ticket.location}</strong>
              </div>
              <div className="badge">
                <span className="muted">Техника:</span> <strong>{ticket.assetTag}</strong>
              </div>
              <div className="badge">
                <span className="muted">Создана:</span> <strong>{formatDate(ticket.createdAt)}</strong>
              </div>
              <div className="badge">
                <span className="muted">Закрыта:</span> <strong>{formatDate(ticket.closedAt)}</strong>
              </div>
              <div className="badge">
                <span className="muted">Исполнитель:</span> <strong>{ticket.assigneeName || "—"}</strong>
              </div>
            </div>
          </div>

          <div className="col">
            <div className="h2">Обработка</div>

            <div className="field">
              <div className="label">Статус</div>
              <select
                className="select"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                disabled={!isAgent}
              >
                {META.statuses.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

            <div className="field">
              <div className="label">Исполнитель</div>
              <input
                className="input"
                value={assigneeName}
                onChange={(e) => setAssigneeName(e.target.value)}
                disabled={!isAgent}
              />
            </div>

            <div className="field">
              <div className="label">Заметка / итог</div>
              <textarea
                className="textarea"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                disabled={!isAgent}
              />
            </div>

            {!isAgent ? (
              <div className="muted" style={{ fontSize: 12, lineHeight: 1.45 }}>
                Редактирование доступно только в роли “Техник”.
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
