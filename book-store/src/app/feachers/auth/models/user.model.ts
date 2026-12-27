export interface User{
    id:number,
    username:string,
    password:string,
    role:'custumer'|'admin',
    fullname:string,
    email:string,
    discount:number,
    phonenumber:string,
    adress:string
}

export interface UserDetails{
    username:string,
    password:string,
    fullname:string,
    email:string,
    phonenumber:string,
    adress:string
}