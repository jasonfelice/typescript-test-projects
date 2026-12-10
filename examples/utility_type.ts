type NullableKeys<T> = {
    [K in keyof T]: null extends T[K] ? K : never
}

type PickByValue<T, Value> = {
    [K in keyof T as T[K] extends Value ? K : never]: T[K];
}

type OptionalProperties<T> = {
    [K in keyof T as {} extends {[P in K]: T[P]} ? K : never]: T[K];
}

type RequiredKeys<T> = {
    [K in keyof T]-?:
        {} extends Pick<T, K> ? never : K;
}[keyof T];