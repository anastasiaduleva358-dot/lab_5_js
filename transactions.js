export let transactions = [];

/**
 * Добавить транзакцию
 * @param {Object} transaction
 */
export function add(transaction) {
    transactions.push(transaction);
}

/**
 * Удалить транзакцию по id
 * @param {string} id
 */
export function remove(id) {
    transactions = transactions.filter(t => t.id !== id);
}