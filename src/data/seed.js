export const SEED_USERS = [
  { id: "u1", role: "user", name: "Иванов И.И.", dept: "Бухгалтерия" },
  { id: "u2", role: "user", name: "Петров П.П.", dept: "Отдел продаж" },
  { id: "a1", role: "agent", name: "Сидоров С.С.", dept: "ИТ-служба" }
];

export const SEED_TICKETS = [
  {
    id: "T-1001",
    title: "Не включается ПК в кабинете 203",
    description: "При нажатии кнопки питания нет реакции. Возможно, блок питания.",
    category: "ПК",
    priority: "Высокий",
    status: "Новая",
    requesterId: "u1",
    requesterName: "Иванов И.И.",
    location: "Каб. 203",
    assetTag: "ПК-102",
    assigneeId: "",
    assigneeName: "",
    createdAt: "2025-12-20T09:10:00.000Z",
    closedAt: "",
    lastNote: ""
  },
  {
    id: "T-1002",
    title: "Принтер печатает с полосами",
    description: "Полосы по всей странице. Картридж меняли месяц назад.",
    category: "Принтер",
    priority: "Средний",
    status: "В работе",
    requesterId: "u2",
    requesterName: "Петров П.П.",
    location: "Каб. 105",
    assetTag: "PRN-05",
    assigneeId: "a1",
    assigneeName: "Сидоров С.С.",
    createdAt: "2025-12-21T11:35:00.000Z",
    closedAt: "",
    lastNote: ""
  },
  {
    id: "T-1003",
    title: "Нет доступа к сетевой папке",
    description: "Ошибка доступа при открытии \\server\\docs. Раньше работало.",
    category: "Сеть",
    priority: "Высокий",
    status: "Ожидает",
    requesterId: "u2",
    requesterName: "Петров П.П.",
    location: "Каб. 105",
    assetTag: "NET-SHARE",
    assigneeId: "a1",
    assigneeName: "Сидоров С.С.",
    createdAt: "2025-12-22T08:20:00.000Z",
    closedAt: "",
    lastNote: "Ожидаю подтверждение от администратора домена."
  },
  {
    id: "T-1004",
    title: "Переустановить офисный пакет",
    description: "Нужно обновить Office на рабочем месте, лицензия есть.",
    category: "ПО",
    priority: "Низкий",
    status: "Закрыта",
    requesterId: "u1",
    requesterName: "Иванов И.И.",
    location: "Каб. 203",
    assetTag: "SW-LIC-Office",
    assigneeId: "a1",
    assigneeName: "Сидоров С.С.",
    createdAt: "2025-12-18T14:05:00.000Z",
    closedAt: "2025-12-19T09:50:00.000Z",
    lastNote: "Office обновлен, проверка активации выполнена."
  },
  {
    id: "T-1005",
    title: "Не работает веб-камера в Teams",
    description: "Камера определяется, но в Teams черный экран.",
    category: "Другое",
    priority: "Средний",
    status: "Новая",
    requesterId: "u1",
    requesterName: "Иванов И.И.",
    location: "Каб. 203",
    assetTag: "CAM-11",
    assigneeId: "",
    assigneeName: "",
    createdAt: "2025-12-23T10:12:00.000Z",
    closedAt: "",
    lastNote: ""
  }
];

export const META = {
  categories: ["ПК", "Принтер", "Сеть", "ПО", "Другое"],
  priorities: ["Низкий", "Средний", "Высокий"],
  statuses: ["Новая", "В работе", "Ожидает", "Закрыта"]
};
