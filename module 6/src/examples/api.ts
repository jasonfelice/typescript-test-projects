import {PORT, API_URL} from '../config.js';

interface ApiUser {
    id: number;
    name: string;
    email: string;
}

function handleError(error: unknown): string {
    if(error instanceof Error) {
        return error.message;
    } else if (typeof error === "string") {
        return error;
    }
    return "An unknown error occurred.";
}

// user defined typeguard function to check if the data is of type ApiUser
function isApiUser(data: unknown): data is ApiUser {
    if (typeof data!== 'object' || data === null) return false;
    const id = "id" in data && typeof data.id === 'number';
    const name = "name" in data &&typeof data.name === 'string';
    const email = "email" in data && typeof data.email === 'string';
    return id && name && email;
};

async function fetchUser(id: number): Promise<ApiUser> {
    const res = await fetch(`${API_URL}/${id}`);
    if(!res.ok) throw new Error(`Something went wrong! ${res.status}`);
    const user: unknown = await res.json();
    if(!isApiUser(user)) throw new Error('Invalid user data');
    return user;
}


async function main(): Promise<void> {
try {
    const result = await fetchUser(1);
    console.log(result);
} catch(error) {
    console.error(handleError(error));
}
}

main();