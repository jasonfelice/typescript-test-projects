import { calculateTotal, calculateAverage } from './utils/calculations.js';
import { getAllTransactions, getTransactionById, addTransaction } from './services/transactionService.js';

addTransaction({
    id: 4,
    title: "",
    amount: 25.00,
    category: "Utilities",
    createdAt: new Date()
});

try {
    addTransaction({
        id: 5,
        title: "New Transaction",
        amount: 100.00,
        category: "Entertainment",
        createdAt: new Date()
    });

       addTransaction({
        id: 6,
        title: "",
        amount: 100.00,
        category: "Entertainment",
        createdAt: new Date()
    });

    
    addTransaction({
        id: 7,
        title: "New Transaction",
        amount: -100.00,
        category: "Entertainment",
        createdAt: new Date()
    });

    addTransaction({
        id: 7,
        title: "New Transaction",
        amount: 100.00,
        category: "",
        createdAt: new Date()
    });

        addTransaction({
        id: 3,
        title: "New Transaction",
        amount: 100.00,
        category: "Entertainment",
        createdAt: new Date()
    });
} catch (error) {
    console.error("Error adding transaction:", (error as Error).message);
}