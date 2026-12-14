type ApiResponse<T> = {
    status: number;
    data: T;
    error?: string;
};

type ResponseData<T> = T extends { status: number; data: infer D } ? D : never;


type UserResponse = ApiResponse<{
    id: number;
    name: string;
}>;

type UserData = ResponseData<UserResponse>;


function extractData<D, T extends {data: D}>(
    response: T
): D {
    return response.data;
}

type IsApiResponse<T> = T extends { status: number; data: unknown } ? true: false; // checks if T is an ApiResponse type

type A = IsApiResponse<ApiResponse<{id: string, name: string}>>; // true
type B = IsApiResponse<string>; // false