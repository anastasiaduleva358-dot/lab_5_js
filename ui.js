import { shortText, formatDate } from "./utils.js";

const tableBody = document.querySelector("tbody"); //ищет первый подходящий элемент в DOM
const fullDesc = document.getElementById("fullDescription");

/**
 * Добавление строки в таблицу
 */
export function renderTransaction(transaction) {
    const row = document.createElement("tr");
    row.dataset.id = transaction.id;

    row.innerHTML = `
        <td>${formatDate(transaction.date)}</td>
        <td>${transaction.category}</td>
        <td>${shortText(transaction.description)}</td>
        <td><button data-id="${transaction.id}">Удалить</button></td>
    `;

    // цвет строки
    row.style.backgroundColor = transaction.amount > 0 ? "lightgreen" : "lightcoral";

    tableBody.appendChild(row);
}

/**
 * Удаление строки
 */
export function removeRow(id) {
    const row = document.querySelector(`tr[data-id="${id}"]`);
    if (row) row.remove();
}

/**
 * Подсчет суммы
 */
export function calculateTotal(transactions) {
    const sum = transactions.reduce((acc, t) => acc + t.amount, 0);
    totalEl.textContent = sum;
}

/**
 * Показ полного описания
 */
export function showFullDescription(text) {
    fullDesc.textContent = text;
}