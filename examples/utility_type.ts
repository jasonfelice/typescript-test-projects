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


type IsUnion<T, C = T> =
    T extends C
        ? [C] extends [T]
            ? false
            : true
        : never;


type TypeCategory<T> =
    T extends string ? "text" :
    T extends number ? "numeric" :
    T extends boolean ? "boolean" :
    T extends readonly unknown[] ? "array" :
    T extends (...args: any) => any ? "function" :
    T extends null | undefined ? "nullish" :
    T extends object ? "object" :
    never;


// Recursively unwraps a type from Promise or Array

type DeepArray<T> = T extends (infer U)[] ? DeepArray<U> : T;
type X = DeepArray<number[][][][]>; // number

type Unwrap<T> =
    T extends Promise<infer P> ? Unwrap<P> :
    T extends readonly (infer I)[] ? Unwrap<I> :
    T;

type DeepReadonly<T> = {
    readonly [K in keyof T]: T[K] extends object
        ? DeepReadonly<T[K]>
        : T[K];
};

type ReadonlyUser = DeepReadonly<{name: string, address: {city: string}}>; // Readonly properties of User



type DeepPartial<T> = {
    [K in keyof T]?: T[K] extends object
        ? DeepPartial<T[K]>
        : T[K];
};

type PartialUser = DeepPartial<{name: string, address: {city: string}}>; // Partial properties of User


type Flatten<T> = T extends (infer U)[] ? Flatten<U> : T;

type flattenedA = Flatten<[1, [2, 3], [[4]], 5]>;  // 1 | 2 | 3 | 4 | 5
type flattenedB = Flatten<[[string], [[number]], boolean]>;  // string | number | boolean


type TupleToNestedObject<Keys, Value> =
    Keys extends [infer First extends PropertyKey, ...infer Rest extends PropertyKey[]]
        ? {
           [K in First]:   TupleToNestedObject<Rest, Value>
        }
        : Value;


type A = TupleToNestedObject<
    ["user", "profile", "name"],
    string
>;
// {
//     user: {
//         profile: {
//             name: string;
//         };
//     };
// }