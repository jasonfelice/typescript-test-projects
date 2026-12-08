type NullableKeys<T> = {
    [K in keyof T]: null extends T[K] ? K : never
}