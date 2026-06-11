"use client"
import { useCart } from "@/contexts/CartContext";
import ProductCard from "@/component/productCard";

export default function Cartpage() {
    const { cartItems } = useCart();

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {cartItems.map((cartItem) => (
                <ProductCard
                    key={cartItem.id}
                    id={cartItem.id}
                    title={cartItem.title}
                    image_url={cartItem.image_path}
                    price={cartItem.price}
                />
            ))}
        </div>
    )
}

