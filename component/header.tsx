
"use client"
import { ShoppingCart } from "lucide-react";
import { useCart } from "@/contexts/CartContext"
import Link from "next/link";

export default function Header() {
    const cart = useCart()
    const count = cart.cartItems.length
    return (

        <div className="flex justify-between items-center">
            <h1 className="text-4xl font-bold p-4 bg-red-300">MEESHO</h1>
            <Link href={"/Cart"}>
                <ShoppingCart />
                <p> {count}</p>
            </Link>
        </div>
    )
}