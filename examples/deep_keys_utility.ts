type DeepKeys<T> = {
    [K in keyof T]:
        T[K] extends object
            ? K | `${K & string}.${DeepKeys<T[K]> & string}`
            : K
}[keyof T];


type User = {
    name: string;
    address: {
        city: string;
        country: string;
    };
    settings: {
        theme: {
            mode: string;
        };
    };
};

type Keys = DeepKeys<User>;

// "name"
// | "address"
// | "address.city"
// | "address.country"
// | "settings"
// | "settings.theme"
// | "settings.theme.mode"