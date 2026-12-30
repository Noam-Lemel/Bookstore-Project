export interface User {
  id: number;
  username: string;
  password: string;
  role: 'customer' | 'admin';
  fullname: string;
  email: string;
  discount: number;
  phonenumber: string;
  address: string;
}

export interface UserDetails {
  username: string;
  password: string;
  fullname: string;
  email: string;
  phonenumber: string;
  address: string;
}
