// Страница входа (выбор роли и пользователя)
import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getUsers, setSession } from "../lib/storage.js";

export default function Login() {
  const nav = useNavigate();
  const users = useMemo(() => getUsers(), []);
  const userList = users.filter((u) => u.role === "user");
  const agent = users.find((u) => u.role === "agent");

  const [role, setRole] = useState("user");
  const [userId, setUserId] = useState(userList[0]?.id || "");

  const activeName = useMemo(() => {
    if (role === "agent") return agent?.name || "—";
    const u = userList.find((x) => x.id === userId);
    return u?.name || "—";
  }, [role, userId, userList, agent]);

  const enter = () => {
    if (role === "agent") {
      if (!agent) return;
      setSession({ role: "agent", id: agent.id, name: agent.name });
      nav("/tickets");
      return;
    }
    const u = userList.find((x) => x.id === userId);
    if (!u) return;
    setSession({ role: "user", id: u.id, name: u.name });
    nav("/tickets");
  };

  return (
    <div className="container">
      <div className="card" style={{ maxWidth: 760, margin: "60px auto" }}>
        <div className="h1">Вход</div>
        <div className="muted" style={{ marginBottom: 14 }}>
          Выберите роль и пользователя
        </div>

        <div className="row">
          <div className="col">
            <div className="field">
              <div className="label">Роль</div>
              <select
                className="select"
                value={role}
                onChange={(e) => setRole(e.target.value)}
              >
                <option value="user">Сотрудник</option>
                <option value="agent">Техник</option>
              </select>
            </div>

            {role === "user" ? (
              <div className="field">
                <div className="label">Сотрудник</div>
                <select
                  className="select"
                  value={userId}
                  onChange={(e) => setUserId(e.target.value)}
                >
                  {userList.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.name} — {u.dept}
                    </option>
                  ))}
                </select>
              </div>
            ) : (
              <div className="field">
                <div className="label">Техник</div>
                <div className="input" style={{ display: "flex", alignItems: "center" }}>
                  {agent ? `${agent.name} — ${agent.dept}` : "Техник не найден"}
                </div>
              </div>
            )}

            <div className="split" style={{ marginTop: 12 }}>
              <button className="btn primary" onClick={enter}>
                Войти
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
