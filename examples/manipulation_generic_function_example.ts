type Product = {
    id: number;
    name: string;
    price: number;
    description: string;
    available: boolean;
};

type EditableKeys<T> = {
    [K in keyof T]: NonNullable<T[K]> extends number | string ? K : never;
}[keyof T];

function updateProperty<
    T,
    K extends EditableKeys<T>
>(
    obj: T,
    key: K,
    value: NonNullable<T[K]>
): T {
    return { ...obj, [key]: value };
}

