"use client";

import { createClient } from "@/utils/supabase/client";
import { Pencil, Trash } from "lucide-react";

interface Props {
    products: any[];
    onEdit: (product: any) => void;
    onDeleted: () => void;
}

export default function ProductList({
    products,
    onEdit,
    onDeleted,
}: Props) {
    const supabase = createClient();

    async function deleteProduct(product: any) {
        if (
            !window.confirm(
                `Delete "${product.title}"?`
            )
        ) {
            return;
        }

        if (product.image_path) {
            await supabase.storage
                .from("product-images")
                .remove([product.image_path]);
        }

        await supabase
            .from("products")
            .delete()
            .eq("id", product.id);

        onDeleted();
    }

    return (
        <div className="bg-white dark:bg-gray-900 rounded-2xl border p-6">
            <h2 className="text-xl font-bold mb-6">
                Products
            </h2>

            <div className="space-y-4">
                {products.map((product) => (
                    <div
                        key={product.id}
                        className="flex items-center justify-between border rounded-lg p-4"
                    >
                        <div>
                            <h3 className="font-medium">
                                {product.title}
                            </h3>

                            <p className="text-sm text-gray-500">
                                ${product.price}
                            </p>
                        </div>

                        <div className="flex gap-2">
                            <button
                                onClick={() =>
                                    onEdit(product)
                                }
                                className="p-2 bg-blue-500 text-white rounded"
                            >
                                <Pencil size={18} />
                            </button>

                            <button
                                onClick={() =>
                                    deleteProduct(product)
                                }
                                className="p-2 bg-red-500 text-white rounded"
                            >
                                <Trash size={18} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}