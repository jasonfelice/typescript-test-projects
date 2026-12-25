type ParseRoute<R> = R extends `/${infer D}/${infer A}` ?
                        A extends `${string}/${string}`? never: [D, A]:
                        never;


type A = ParseRoute<"/users/get">;
// ["users", "get"]

type B = ParseRoute<"/products/delete">;
// ["products", "delete"]

type C = ParseRoute<"/users">;
// never

type D = ParseRoute<"users/get">;
// never