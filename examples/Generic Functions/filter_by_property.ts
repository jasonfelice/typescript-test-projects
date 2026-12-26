const users = [
    { id: 1, name: "Alex", active: true },
    { id: 2, name: "Sam", active: false },
    { id: 3, name: "John", active: true }
];

function filterByProperty<T, K extends keyof T> (list: T[], property: K, value: T[K]) {
    return list.filter((item) => item[property] === value);
}