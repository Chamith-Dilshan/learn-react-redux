import axios from "axios";
import type {Product} from "../redux/features/product/product-types.ts";

const api = axios.create({
    baseURL: "https://fakestoreapi.com/",
    headers:{'Content-Type': 'application/json'}
})

export const fetchAll = () =>
    api.get<Product[]>('/products');
export const create = (p:Omit<Product, 'id'>) =>
    api.post<Product>('/products',p);
export const update = (id: number,p:Partial<Product>) =>
    api.put<Product>(`/products/${id}`,p);
export const remove = (id: number) =>
    api.delete(`/products/${id}`);