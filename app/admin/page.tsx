"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/utils/supabase/client";
import ProductForm from "@/component/ProductForm";
import ProductList from "@/component/ProductList";
import Link from "next/link";
import { StepBack } from "lucide-react";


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
                <div className="flex justify-start">
                    <Link
                        href="/"
                        className="group inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg shadow-sm hover:bg-gray-50 active:scale-95 active:bg-gray-100 dark:bg-gray-900 dark:text-gray-300 dark:border-gray-700 dark:hover:bg-gray-800 dark:active:bg-gray-800 transition-all duration-200"
                    >
                        <StepBack className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-1" />
                        Back to Products
                    </Link>
                </div>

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



