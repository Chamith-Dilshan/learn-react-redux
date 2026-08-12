import React, {useEffect, useState, type SyntheticEvent} from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from "../reduxToolkit/store.ts";
import {
    createProduct,
    fetchProducts,
    updateProduct,
    deleteProduct,
    type Product
} from "../reduxToolkit/features/product/productSlice.ts";

export const RTKProductList: React.FC = () => {
    const dispatch = useDispatch<AppDispatch>();

    const { items, loading, error, success } = useSelector(
        (state: RootState) => state.product,
    );

    const [newTitle, setNewTitle] = useState('');
    const [newPrice, setNewPrice] = useState<number>(0);

    const [editingId, setEditingId] = useState<number | null>(null);
    const [editName, setEditName] = useState('');
    const [editPrice, setEditPrice] = useState<number>(0);

    useEffect(() => {
        dispatch(fetchProducts());
    }, [dispatch]);

    const handleCreate = (e: SyntheticEvent) => {
        e.preventDefault();

        dispatch(
            createProduct({
                title: newTitle,
                price: newPrice,
                description: "",
                category: "",
                image: "",
            }),
        );

        setNewTitle('');
        setNewPrice(0);
    };

    const startEdit = (p: Product) => {
        setEditingId(p.id);
        setEditName(p.title);
        setEditPrice(p.price);
    };

    const submitEdit = (e: SyntheticEvent) => {
        e.preventDefault();

        if (editingId !== null) {
            dispatch(updateProduct({
                id: editingId,
                data: { title: editName, price: editPrice }
            }));
            setEditingId(null);
        }
    };

    const handleDelete = (id: number) => {
        if (window.confirm('Delete this product?')) {
            dispatch(deleteProduct(id));
        }
    };

    return (
        <div className="mx-auto max-w-200 px-4 py-6 sm:px-6">
            <div className="mb-6 border border-slate-900 bg-transparent p-6 shadow-(--shadow) backdrop-blur sm:p-8">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h2 className="text-3xl font-semibold text-slate-950">Products</h2>
                        <p className="mt-1 max-w-xl text-sm text-slate-400">
                            Manage items from the Fake Store API with a clean, scrollable card layout.
                        </p>
                    </div>
                    <div className="flex flex-wrap gap-2 text-sm text-slate-500">
                        {loading && <span className=" bg-slate-100 px-3 py-1">Loading…</span>}
                        {error && <span className=" bg-rose-100 px-3 py-1 text-rose-700">{error}</span>}
                        {success && <span className="bg-purple-200 px-3 py-1 text-purple-700">{success}</span>}
                    </div>
                </div>

                <form
                    onSubmit={handleCreate}
                    className="mt-6 grid gap-3 border border-slate-700 bg-transparent p-5 shadow-sm sm:grid-cols-[1.4fr_1fr_auto]"
                >
                    <input
                        className="h-9 border border-slate-600 bg-gray-600 px-4 text-slate-200 outline-none transition focus:ring-2 focus:ring-purple-100"
                        placeholder="Title"
                        value={newTitle}
                        onChange={(e) => setNewTitle(e.target.value)}
                        required
                    />
                    <input
                        className="h-9  border border-slate-600 bg-gray-600 px-4 text-slate-200 outline-none transition focus:ring-2 focus:ring-purple-100"
                        type="number"
                        placeholder="Price"
                        value={newPrice}
                        onChange={(e) => setNewPrice(parseFloat(e.target.value))}
                        required
                    />
                    <button
                        type="submit"
                        className="counter"
                    >
                        Add product
                    </button>
                </form>
            </div>

            <div className="h-200 overflow-y-auto pb-3">
                <div className="flex max-w-225 flex-col gap-4 sm:max-w-250">
                    {items.map((p) => (
                        <article
                            key={p.id}
                            className="border border-slate-200 bg-transparent p-5 shadow-(--shadow)"
                        >
                            {editingId === p.id ? (
                                <form className="space-y-4" onSubmit={submitEdit}>
                                    <div className="grid gap-3 sm:grid-cols-2">
                                        <input
                                            className="h-9 w-full  border border-slate-600 bg-gray-600 px-4 text-slate-200 outline-none transition focus:ring-2 focus:ring-purple-100"
                                            value={editName}
                                            onChange={(e) => setEditName(e.target.value)}
                                            required
                                        />
                                        <input
                                            className="h-9 w-full  border border-slate-600 bg-gray-600 px-4 text-slate-200 outline-none transition focus:ring-2 focus:ring-purple-100"
                                            type="number"
                                            value={editPrice}
                                            onChange={(e) => setEditPrice(parseFloat(e.target.value))}
                                            required
                                        />
                                    </div>
                                    <div className="flex flex-wrap gap-3 sm:justify-end">
                                        <button
                                            type="submit"
                                            className="counter"
                                        >
                                            Save
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setEditingId(null)}
                                            className="counter"
                                        >
                                            Cancel
                                        </button>
                                    </div>
                                </form>
                            ) : (
                                <div className="grid gap-4 sm:grid-cols-[1fr_auto] sm:items-start">
                                    <div>
                                        <h3 className="text-xl font-semibold text-white">{p.title}</h3>
                                        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">
                                            {p.description || 'No description available.'}
                                        </p>
                                        <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-slate-500">
                                            <span className=" bg-slate-100 px-3 py-1">${p.price.toFixed(2)}</span>
                                            <span className=" bg-purple-100 px-3 py-1 text-purple-700">{p.category}</span>
                                        </div>
                                    </div>
                                    <div className="flex flex-wrap justify-end gap-3">
                                        <button
                                            onClick={() => startEdit(p)}
                                            className="counter"
                                        >
                                            Edit
                                        </button>
                                        <button
                                            onClick={() => handleDelete(p.id)}
                                            className="counter"
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            )}
                        </article>
                    ))}
                </div>
            </div>
        </div>
    );
};
