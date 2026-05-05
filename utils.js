/**
 * Генерация уникального ID
 * @returns {string}
 */
export function generateId() {
    return Date.now().toString();
}

/**
 * Форматирование даты
 * @param {Date} date
 * @returns {string}
 */
export function formatDate(date) {
    return date.toLocaleString();
}

/**
 * Получить первые 4 слова
 * @param {string} text
 * @returns {string}
 */
export function shortText(text) {
    return text.split(" ").slice(0, 4).join(" ");
}