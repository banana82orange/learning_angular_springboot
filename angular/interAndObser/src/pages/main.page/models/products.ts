export interface Products {
    id: string
    name: string
    email: string
    last_login: string
    token: string
}


export interface resData {
    token: string
    data: Products[]
}
