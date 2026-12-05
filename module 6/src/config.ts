const apiPoint = process.env.API_URL;
const portValue = process.env.PORT;

if(!apiPoint || !portValue) {
    throw new Error("API_URL and PORT must be defined in the environment variables.");
}

export const API_URL: string = apiPoint;

const port = Number(portValue);

if(!Number.isInteger(port) || port <= 0) {
    throw new Error("PORT must be a positive integer.");
}
export const PORT: number = port;