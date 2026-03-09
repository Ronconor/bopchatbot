export type ServiceResponse<T> = {
    data: T | null;
    error: string | null;
    status: number;
};

export interface PaginatedParams {
    page?: number;
    pageSize?: number;
}
