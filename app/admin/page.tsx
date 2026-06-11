"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/utils/supabase/client";
import ProductForm from "@/component/ProductForm";
import ProductList from "@/component/ProductList";

export default function AdminPage() {
    const supabase = createClient();

    const [products, setProducts] = useState<any[]>([]);
    const [editingProduct, setEditingProduct] = useState<any>(null);

    async function fetchProducts() {
        const { data } = await supabase
            .from("products")
            .select("*")
            .order("id", { ascending: false });

        setProducts(data || []);
    }

    useEffect(() => {
        fetchProducts();
    }, []);

    return (
        <main className="min-h-screen bg-gray-50 dark:bg-gray-950 p-8">
            <div className="max-w-5xl mx-auto space-y-8">
                <ProductForm
                    editingProduct={editingProduct}
                    onSuccess={() => {
                        setEditingProduct(null);
                        fetchProducts();
                    }}
                    onCancel={() => setEditingProduct(null)}
                />

                <ProductList
                    products={products}
                    onEdit={setEditingProduct}
                    onDeleted={fetchProducts}
                />
            </div>
        </main>
    );
}