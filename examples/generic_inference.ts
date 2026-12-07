function first<T>(arr: T[]): T | undefined {
    return arr[0];
}
const result = first([1, 'string', true]); // result is inferred as number | string | boolean