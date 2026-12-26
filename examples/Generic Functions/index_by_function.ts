const users = [
    { id: 1, name: "Alex", active: true },
    { id: 2, name: "Sam", active: false },
    { id: 3, name: "John", active: true }
];

function indexBy<T, K extends keyof T, V extends string | number>(
    list: T[],
    property: K & (T[K] extends V ? K : never)
): Record<V, T> {
    return Object.fromEntries(list.map((item) => [item[property], item])) as Record<V, T>;
}

const result = indexBy(users, "id");