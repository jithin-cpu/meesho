"use client"
import { useCart } from "@/contexts/CartContext";
import ProductCard from "@/component/productCard";
import { createClient } from "@/utils/supabase/client";
import { useRouter } from "next/navigation";


export default function Cartpage() {
    const { cartItems } = useCart();
    const supabase = createClient();
    const router = useRouter();
    async function Plasceorder() {
        const {
            data: { user },
        } = await supabase.auth.getUser();
        if (!user) {
            router.push("/login");
            return;
        }
        const total = 0;
        const { data: order, error } = await supabase
            .from("orders")
            .insert({ user_id: user.id, total })
            .select()
            .single();



        await supabase.from("order_items").insert(
            cartItems.map((item) => ({
                order_id: order.id,
                product_id: item.id,
                quantity: 1,
                price: item.price, // snapshot the current price
            })),
        )

    }
    return (

        <div className="grid grid-flow-row bg-white grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            <button className="bg-green-500 text-white p-4 rounded-full" onClick={() => Plasceorder()}>Place order </button>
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


