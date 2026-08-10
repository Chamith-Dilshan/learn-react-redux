import React, {useEffect, useState, type SyntheticEvent} from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from "../redux/store.ts";
import { addProduct, deleteProduct, editProduct, fetchProducts } from "../redux";
import type { Product } from "../redux/features/product/product-types.ts";

export const ProductList: React.FC = () => {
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
            addProduct({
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
            dispatch(editProduct(editingId, { title: editName, price: editPrice }));
            setEditingId(null);
        }
    };

    const handleDelete = (id: number) => {
        if (window.confirm('Delete this product?')) {
            dispatch(deleteProduct(id));
        }
    };

    return (
        <div className="mx-auto max-w-[1000px] px-4 py-6 sm:px-6">
            <div className="mb-6 rounded-[30px] border border-slate-200 bg-white/90 p-6 shadow-[var(--shadow)] backdrop-blur sm:p-8">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h2 className="text-3xl font-semibold text-slate-950">Products</h2>
                        <p className="mt-1 max-w-xl text-sm text-slate-600">
                            Manage items from the Fake Store API with a clean, scrollable card layout.
                        </p>
                    </div>
                    <div className="flex flex-wrap gap-2 text-sm text-slate-500">
                        {loading && <span className="rounded-2xl bg-slate-100 px-3 py-1">Loading…</span>}
                        {error && <span className="rounded-2xl bg-rose-100 px-3 py-1 text-rose-700">{error}</span>}
                        {success && <span className="rounded-2xl bg-emerald-100 px-3 py-1 text-emerald-700">{success}</span>}
                    </div>
                </div>

                <form
                    onSubmit={handleCreate}
                    className="mt-6 grid gap-3 rounded-[28px] border border-slate-200 bg-slate-50 p-5 shadow-sm sm:grid-cols-[1.4fr_1fr_auto]"
                >
                    <input
                        className="h-12 rounded-2xl border border-slate-300 bg-white px-4 text-slate-900 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
                        placeholder="Title"
                        value={newTitle}
                        onChange={(e) => setNewTitle(e.target.value)}
                        required
                    />
                    <input
                        className="h-12 rounded-2xl border border-slate-300 bg-white px-4 text-slate-900 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
                        type="number"
                        placeholder="Price"
                        value={newPrice}
                        onChange={(e) => setNewPrice(parseFloat(e.target.value))}
                        required
                    />
                    <button
                        type="submit"
                        className="inline-flex h-12 items-center justify-center rounded-2xl bg-purple-600 px-6 text-sm font-semibold text-white transition hover:bg-purple-700"
                    >
                        Add product
                    </button>
                </form>
            </div>

            <div className="overflow-x-auto pb-3">
                <div className="flex min-w-[900px] flex-col gap-4 sm:min-w-[1000px]">
                    {items.map((p) => (
                        <article
                            key={p.id}
                            className="rounded-[30px] border border-slate-200 bg-white p-5 shadow-[var(--shadow)]"
                        >
                            {editingId === p.id ? (
                                <form className="space-y-4" onSubmit={submitEdit}>
                                    <div className="grid gap-3 sm:grid-cols-2">
                                        <input
                                            className="h-12 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 text-slate-900 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
                                            value={editName}
                                            onChange={(e) => setEditName(e.target.value)}
                                            required
                                        />
                                        <input
                                            className="h-12 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 text-slate-900 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
                                            type="number"
                                            value={editPrice}
                                            onChange={(e) => setEditPrice(parseFloat(e.target.value))}
                                            required
                                        />
                                    </div>
                                    <div className="flex flex-wrap gap-3 sm:justify-end">
                                        <button
                                            type="submit"
                                            className="inline-flex h-11 items-center justify-center rounded-2xl bg-slate-900 px-5 text-sm font-semibold text-white transition hover:bg-slate-800"
                                        >
                                            Save
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setEditingId(null)}
                                            className="inline-flex h-11 items-center justify-center rounded-2xl border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
                                        >
                                            Cancel
                                        </button>
                                    </div>
                                </form>
                            ) : (
                                <div className="grid gap-4 sm:grid-cols-[1fr_auto] sm:items-start">
                                    <div>
                                        <h3 className="text-xl font-semibold text-slate-950">{p.title}</h3>
                                        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
                                            {p.description || 'No description available.'}
                                        </p>
                                        <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-slate-500">
                                            <span className="rounded-2xl bg-slate-100 px-3 py-1">${p.price.toFixed(2)}</span>
                                            <span className="rounded-2xl bg-purple-100 px-3 py-1 text-purple-700">{p.category}</span>
                                        </div>
                                    </div>
                                    <div className="flex flex-wrap justify-end gap-3">
                                        <button
                                            onClick={() => startEdit(p)}
                                            className="inline-flex h-11 items-center justify-center rounded-2xl bg-slate-900 px-5 text-sm font-semibold text-white transition hover:bg-slate-800"
                                        >
                                            Edit
                                        </button>
                                        <button
                                            onClick={() => handleDelete(p.id)}
                                            className="inline-flex h-11 items-center justify-center rounded-2xl bg-rose-600 px-5 text-sm font-semibold text-white transition hover:bg-rose-700"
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
