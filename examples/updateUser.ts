type User = {
    id: number;
    name: string;
    email: string;
    age?: number;
    active: boolean;
};

type EditableKeys<T> = {
    [K in keyof T]: NonNullable<T[K]> extends number | string ? K : never;
}[keyof T];


type X = EditableKeys<User>;


function updateFields<T>(obj: T, updates: Partial<{[P in EditableKeys<T>]: T[P]}>): T {
   return {...obj, ...updates}
}

const user: User = {
    id: 1,
    name: "Jake",
    email: "jake@email.com",
    age: 27,
    active: true
}

const updatedUser = updateFields(user, {id: 2, age: 26, email: "jake0@gmail.com"})

console.log(updatedUser);