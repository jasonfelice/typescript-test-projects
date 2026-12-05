interface User {
    id: number;
    name: string;
    email?: string;
    address?: {
        city?: string;
        country?: string;
    };
}

const users: User[] = [
    { id: 1, name: "Alice", email: "alice@example.com" },
    { id: 2, name: "Bob", email: "bob@example.com", address: { city: "New York", country: "USA" } },
    { id: 3, name: "Charlie", email: "charlie@example.com", address: { country: "UK" } },
];

function getUserLocation(user: User): string {
    return user.address?.city ?? "Unknown";
}



function handleError(error: unknown): string {
    if(error instanceof Error) {
        return error.message;
    } else if (typeof error === "string") {
        return error;
    }
    return "An unknown error occurred.";
}