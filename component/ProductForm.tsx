"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/utils/supabase/client";

interface Props {
    editingProduct: any;
    onSuccess: () => void;
    onCancel: () => void;
}

export default function ProductForm({
    editingProduct,
    onSuccess,
    onCancel,
}: Props) {
    const supabase = createClient();

    const [title, setTitle] = useState("");
    const [price, setPrice] = useState("");
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [preview, setPreview] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (editingProduct) {
            setTitle(editingProduct.title);
            setPrice(editingProduct.price.toString());
            if (editingProduct.image_path) {
                const { data } = supabase.storage
                    .from("product-images")
                    .getPublicUrl(editingProduct.image_path);
                setPreview(data.publicUrl);
            } else {
                setPreview(null);
            }
        } else {
            resetForm();
        }
    }, [editingProduct]);

    function resetForm() {
        setTitle("");
        setPrice("");
        setImageFile(null);
        setPreview(null);
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();

        setLoading(true);

        try {
            if (editingProduct) {
                const updateData: any = {
                    title,
                    price: Number(price),
                };

                if (imageFile) {
                    const path = `products/${Date.now()}-${imageFile.name}`;

                    await supabase.storage
                        .from("product-images")
                        .upload(path, imageFile);

                    updateData.image_path = path;
                }

                await supabase
                    .from("products")
                    .update(updateData)
                    .eq("id", editingProduct.id);
            } else {
                if (!imageFile) return;

                const path = `products/${Date.now()}-${imageFile.name}`;

                await supabase.storage
                    .from("product-images")
                    .upload(path, imageFile);

                await supabase.from("products").insert({
                    title,
                    price: Number(price),
                    image_path: path,
                });
            }

            resetForm();
            onSuccess();
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="bg-white dark:bg-gray-900 rounded-2xl border p-6">
            <h2 className="text-xl font-bold mb-6">
                {editingProduct ? "Edit Product" : "Add Product"}
            </h2>

            <form
                onSubmit={handleSubmit}
                className="space-y-4"
            >
                <input
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Title"
                    className="w-full border rounded-lg p-3"
                />

                <input
                    type="number"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder="Price"
                    className="w-full border rounded-lg p-3"
                />

                <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                        const file =
                            e.target.files?.[0] || null;

                        setImageFile(file);

                        if (file) {
                            setPreview(
                                URL.createObjectURL(file)
                            );
                        }
                    }}
                />

                {preview && (
                    <img
                        src={preview}
                        alt=""
                        className="h-40 w-full object-cover rounded-lg"
                    />
                )}

                <div className="flex gap-3">
                    <button
                        type="submit"
                        disabled={loading}
                        className="bg-blue-600 text-white px-5 py-2 rounded-lg"
                    >
                        {editingProduct
                            ? "Update"
                            : "Add"}
                    </button>

                    {editingProduct && (
                        <button
                            type="button"
                            onClick={onCancel}
                            className="bg-gray-500 text-white px-5 py-2 rounded-lg"
                        >
                            Cancel
                        </button>
                    )}
                </div>
            </form>
        </div>
    );
}