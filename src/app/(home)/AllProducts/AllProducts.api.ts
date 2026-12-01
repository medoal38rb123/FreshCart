
import { AllProductsResponseType, Daum } from './AllProducts.interface';

export async function getAllProducts():Promise<Daum[]> {
    const response = await fetch(`${process.env.NEXT_PUBLIC_BAse_URL}/api/v1/products`)
    const res:AllProductsResponseType = await response.json()
    return res.data
}