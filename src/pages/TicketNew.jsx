// Форма создания новой заявки
import React, { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import TopBar from "../components/TopBar.jsx";
import { META } from "../data/seed.js";
import { getSession, getTickets, saveTickets } from "../lib/storage.js";
import { isoNow, nextTicketId } from "../lib/helpers.js";

export default function TicketNew() {
  const nav = useNavigate();
  const session = getSession();
  const all = useMemo(() => getTickets(), []);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState(META.categories[0]);
  const [priority, setPriority] = useState("Средний");
  const [location, setLocation] = useState("Каб. 203");
  const [assetTag, setAssetTag] = useState("ПК-102");

  if (!session) {
    return (
      <div className="container">
        <div className="card">Сессия не найдена. Перейдите на <Link to="/login">вход</Link>.</div>
      </div>
    );
  }

  const create = () => {
    if (!title.trim() || !description.trim()) return;

    const id = nextTicketId(all);
    const ticket = {
      id,
      title: title.trim(),
      description: description.trim(),
      category,
      priority,
      status: "Новая",
      requesterId: session.role === "agent" ? "u1" : session.id,
      requesterName: session.role === "agent" ? "Иванов И.И." : session.name,
      location: location.trim(),
      assetTag: assetTag.trim(),
      assigneeId: "",
      assigneeName: "",
      createdAt: isoNow(),
      closedAt: "",
      lastNote: ""
    };

    const next = [ticket, ...all];
    saveTickets(next);
    nav(`/tickets/${encodeURIComponent(id)}`);
  };

  return (
    <div className="container">
      <TopBar />

      <div className="card" style={{ maxWidth: 900, margin: "0 auto" }}>
        <div className="h1">Создать заявку</div>
        <div className="muted" style={{ marginBottom: 10 }}>
          Для прототипа достаточно заполнить тему и описание.
        </div>

        <div className="row">
          <div className="col">
            <div className="field">
              <div className="label">Тема</div>
              <input className="input" value={title} onChange={(e) => setTitle(e.target.value)} />
            </div>

            <div className="field">
              <div className="label">Описание</div>
              <textarea className="textarea" value={description} onChange={(e) => setDescription(e.target.value)} />
            </div>
          </div>

          <div className="col">
            <div className="field">
              <div className="label">Категория</div>
              <select className="select" value={category} onChange={(e) => setCategory(e.target.value)}>
                {META.categories.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div className="field">
              <div className="label">Приоритет</div>
              <select className="select" value={priority} onChange={(e) => setPriority(e.target.value)}>
                {META.priorities.map((p) => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
            </div>

            <div className="field">
              <div className="label">Кабинет/место</div>
              <input className="input" value={location} onChange={(e) => setLocation(e.target.value)} />
            </div>

            <div className="field">
              <div className="label">Инвентарный номер / техника</div>
              <input className="input" value={assetTag} onChange={(e) => setAssetTag(e.target.value)} />
            </div>
          </div>
        </div>

        <div className="split" style={{ marginTop: 12 }}>
          <Link className="btn" to="/tickets">Назад</Link>
          <button className="btn primary" onClick={create} disabled={!title.trim() || !description.trim()}>
            Создать
          </button>
        </div>
      </div>
    </div>
  );
}
