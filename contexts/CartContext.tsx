"use client"
import { createContext, useState, ReactNode, useContext } from "react";

export type Product = {
    id: number;
    title: string;
    image_path: string;
    price: number;
}




type CartContextType = {
    cartItems: Product[];
    addToCart: (product: Product) => void;

}

interface CartContextProps {
    children: React.ReactNode;
}

const CartContext = createContext<CartContextType | null>(null)

export function CartProvider({ children }: CartContextProps) {
    const sampleproducts: Product[] = []
    function addToCart(product: Product) {
        setCartItems([...CartItems, product])
    }

    const [CartItems, setCartItems] = useState<Product[]>(sampleproducts)

    return (<CartContext.Provider value={{
        cartItems: CartItems,
        addToCart

    }}>{children}</CartContext.Provider>);
}



export function useCart() {
    const ctx = useContext(CartContext)
    if (!ctx) throw new Error("Ctx")
    return ctx;

}