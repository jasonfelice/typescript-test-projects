type KeysOfType<T, valueType> = { [K in keyof T]: T[K] extends valueType ? K : never }[keyof T];

type Sort = 'asc' | 'desc';