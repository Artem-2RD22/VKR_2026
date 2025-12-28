// Работа с localStorage (пользователи, заявки, сессия)
import { SEED_TICKETS, SEED_USERS } from "../data/seed.js";

const K = {
  users: "hd_users_v1",
  tickets: "hd_tickets_v1",
  session: "hd_session_v1"
};

export function ensureSeeded() {
  const users = localStorage.getItem(K.users);
  const tickets = localStorage.getItem(K.tickets);
  if (!users) localStorage.setItem(K.users, JSON.stringify(SEED_USERS));
  if (!tickets) localStorage.setItem(K.tickets, JSON.stringify(SEED_TICKETS));
}

export function getUsers() {
  return JSON.parse(localStorage.getItem(K.users) || "[]");
}

export function getTickets() {
  return JSON.parse(localStorage.getItem(K.tickets) || "[]");
}

export function saveTickets(tickets) {
  localStorage.setItem(K.tickets, JSON.stringify(tickets));
}

export function getSession() {
  return JSON.parse(localStorage.getItem(K.session) || "null");
}

export function setSession(session) {
  localStorage.setItem(K.session, JSON.stringify(session));
}

export function clearSession() {
  localStorage.removeItem(K.session);
}
