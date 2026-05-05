import { generateId } from "./utils.js";
import { add, remove, transactions } from "./transactions.js";
import { renderTransaction, removeRow, calculateTotal, showFullDescription } from "./ui.js";

const form = document.getElementById("form");
const table = document.getElementById("table");

/**
 * Добавление транзакции
 * @param {Event} e
 */
function addTransaction(e) {
    e.preventDefault();

    const amount = Number(document.getElementById("amount").value);
    const category = document.getElementById("category").value;
    const description = document.getElementById("description").value;

    // валидация
    if (isNaN(amount) || description.trim() === "") {
        alert("Заполните поля корректно");
        return;
    }

    /**
     * Объект транзакции
     */
    const transaction = {
        id: generateId(),
        date: new Date(),
        amount,
        category,
        description
    };

    // добавление в массив
    add(transaction);

    // добавление в таблицу (цвет и краткое описание ui.js)
    renderTransaction(transaction);

    // пересчет суммы
    calculateTotal(transactions);

    form.reset(); // очистка полей ввода
}

// используем функцию
form.addEventListener("submit", addTransaction);


/**
 * Делегирование событий
 */
table.addEventListener("click", (e) => {
    const id = e.target.dataset.id;

    // удаление
    if (e.target.tagName === "BUTTON") {
        remove(id);
        removeRow(id);
        calculateTotal(transactions);
    }

    // показ полного описания
    const row = e.target.closest("tr");
    if (row && row.dataset.id) {
        const t = transactions.find(t => t.id === row.dataset.id);
        if (t) showFullDescription(t.description);
    }
});