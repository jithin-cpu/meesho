"use client"
import { createContext, useState, ReactNode, useContext } from "react";
type Product = {
    id: number;
    title: string;
    image_path: string;
    price: number;
}





type CartContextType = {
    cartItems: Product[];

}

interface CartContextProps {
    children: React.ReactNode;
}

const CartContext = createContext<CartContextType | null>(null)

export function CartProvider({ children }: CartContextProps) {
    const sampleproducts: Product[] = [
        {
            id: 1,
            title: "jackets",
            image_path: "products/jacket.jpg",
            price: 1000,
        },
        {
            id: 2,
            title: "moto g24 power",
            image_path: "products/moto.png",
            price: 1000,
        }



    ]

    const [CartItems, setCartItems] = useState<Product[]>(sampleproducts)

    return (<CartContext.Provider value={{
        cartItems: CartItems
    }}>{children}</CartContext.Provider>);
}



export function useCart() {
    const ctx = useContext(CartContext)
    if (!ctx) throw new Error("Ctx")
    return ctx;

}