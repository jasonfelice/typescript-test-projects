import type { Transaction } from '../types/transactions.js';

export function calculateTotal(transactions: Transaction[]): number {
    return transactions.reduce((total, transaction) => total + transaction.amount, 0);
}

export function calculateAverage(transactions: Transaction[]): number {
    if (transactions.length === 0) return 0;
    const total = calculateTotal(transactions);
    return total / transactions.length;
}