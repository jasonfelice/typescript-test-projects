import type { Transaction } from '../types/transactions.js';

const transactions: Transaction[] = [
    {
        id: 1,
        title: "Grocery Shopping",
        amount: 150.00,
        category: "Food",
        createdAt: new Date()
    },
    {
        id: 2,
        title: "Monthly Rent",
        amount: 1200.00,
        category: "Housing",
        createdAt: new Date()
    },
    {
        id: 3,
        title: "Electricity Bill",
        amount: 75.00,
        category: "Utilities",
        createdAt: new Date()
    }
];

export function getAllTransactions(): Transaction[] {
    return [...transactions];
}

export function getTransactionById(id: number ): Transaction | undefined {
    return transactions.find(transaction => transaction.id === id);
}

export function addTransaction(transaction: Transaction): void {
    if (!transaction.title.trim()) throw new Error("Transaction title cannot be empty.");
    if (transaction.amount <= 0) throw new Error("Transaction amount must be greater than zero.");
    if (!transaction.category.trim()) throw new Error("Transaction category cannot be empty.");
    if (getTransactionById(transaction.id)) throw new Error("Transaction with the same ID already exists.");

    transactions.push(transaction);
}