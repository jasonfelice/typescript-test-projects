async function getUserName(): Promise<string> {
    const user = await Promise.resolve("Alice");
    return user;
}