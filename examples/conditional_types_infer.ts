type User = {
    id: number;
    name: string;
    email: string;
    age?: number;
    active: boolean;
};

type ApiResponse<T> =
    | { status: "success"; data: T }
    | { status: "error"; message: string }
    | { status: "loading" };


type SuccessData<T> = T extends { status: "success"; data: infer D} ? D : never;

type ErrorMessage<T> = T extends { status: "error"; message: infer M} ? M : never;

type ResponseStatus<T> = T extends { status: infer S} ? S : never;


type A = SuccessData<ApiResponse<User>>;
// Data

type B = ErrorMessage<ApiResponse<User>>;
// String

type C = ResponseStatus<ApiResponse<User>>;
// "success" | "error" | "loading"