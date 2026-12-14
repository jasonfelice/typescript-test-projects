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


function extractData<T extends {data: ResponseData<T>}>(
    response: T
): ResponseData<T> {
    return response.data;
}