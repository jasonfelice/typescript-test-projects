type Resource = "users" | "products" | "orders";
type Action = "get" | "create" | "delete";
type ApiRoute<R extends string, A extends string> = `/${R}/${A}`

type A = ApiRoute<"users", "get">;
// "/users/get"

type B = ApiRoute<"products", "delete">;
// "/products/delete"

type C = ApiRoute<Resource, Action>;
// Union of all 9 possible routes.