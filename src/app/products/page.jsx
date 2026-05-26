"use client";

import React, { useEffect, useState } from "react";

const ProductsPage = () => {

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [activeOffer, setActiveOffer] = useState(0);

    const offers = [
        {
            label: "Up to 70% Off",
            sub: "Limited-time deals on best-selling products.",
            cta: "Shop Now",
        },
        {
            label: "Super Saver Sale",
            sub: "Daily offers across electronics, fashion, and more.",
            cta: "Explore Deals",
        },
        {
            label: "Bank Offers",
            sub: "Extra discounts with select cards and partners.",
            cta: "Grab Offer",
        },
        {
            label: "Free Shipping",
            sub: "Free delivery on orders above ₹499.",
            cta: "Start Shopping",
        },
    ];

    useEffect(() => {
        const intervalId = setInterval(() => {
            setActiveOffer((prev) => (prev + 1) % offers.length);
        }, 4200);

        return () => clearInterval(intervalId);
    }, []);

    useEffect(() => {

        const fetchProducts = async () => {

            try {

                const response = await fetch(
                    "https://api.escuelajs.co/api/v1/products"
                );

                const json = await response.json();

                setProducts(json);

            } catch (error) {

                console.log(error);

            } finally {

                setLoading(false);

            }

        };

        fetchProducts();

    }, []);

    const filteredProducts = products.filter((item) =>
        item.title.toLowerCase().includes(
            search.toLowerCase()
        )
    );

    if (loading) {

        return (

            <div className="h-screen flex items-center justify-center">

                <div
                    className="
                    w-12
                    h-12
                    border-4
                    border-blue-500
                    border-t-transparent
                    rounded-full
                    animate-spin
                "
                />

            </div>

        );

    }

    return (

        <div className="h-screen overflow-y-auto p-2 bg-[var(--background)] text-[var(--foreground)]">

            <div className="sticky top-0 bg-[var(--surface)] p-2 z-20 space-y-3">

                <div className="overflow-hidden rounded-[30px] border border-blue-500/20 bg-[var(--surface)] p-4 shadow-2xl shadow-cyan-500/10">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <p className="text-xs uppercase tracking-[0.35em] text-sky-200/70">
                                Flash Offer
                            </p>
                            <h2 className="mt-2 text-xl font-semibold text-[var(--foreground)] sm:text-2xl">
                                {offers[activeOffer].label}
                            </h2>
                            <p className="mt-2 max-w-2xl text-sm text-[var(--muted)] sm:text-base">
                                {offers[activeOffer].sub}
                            </p>
                        </div>

                        <button className="inline-flex items-center justify-center rounded-3xl bg-white px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-slate-950/10 transition hover:bg-slate-100 sm:text-base">
                            {offers[activeOffer].cta}
                        </button>
                    </div>

                    <div className="mt-4 flex items-center justify-center gap-2">
                        {offers.map((_, index) => (
                            <span
                                key={index}
                                className={`h-2 w-8 rounded-full transition-all ${
                                    index === activeOffer
                                        ? "bg-white"
                                        : "bg-white/20"
                                }`}
                            />
                        ))}
                    </div>
                </div>

                <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-strong)] p-2">
                    <input
                        type="text"
                        placeholder="Search products..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full bg-transparent text-[var(--foreground)] px-5 py-3 rounded-2xl border border-[var(--border)] outline-none focus:border-blue-500 transition-all"
                    />
                </div>

            </div>

            {filteredProducts.length > 0 ? (

                filteredProducts.map((item) => (

                    <div
                        key={item.id}
                        className="
                        flex
                        gap-5
                        bg-[var(--surface-strong)]
                        p-4
                        mt-3
                        rounded-3xl
                        border
                        border-[var(--border)]
                        hover:border-blue-500
                        hover:shadow-lg
                        hover:shadow-blue-500/20
                        transition-all
                        duration-300
                    "
                    >

                        <img
                            src={item.images[0]}
                            alt={item.title}
                            className="
                            w-28
                            h-28
                            rounded-2xl
                            object-cover
                        "
                        />

                        <div className="flex flex-col flex-1">

                            <div className="flex justify-between items-start">

                                <h2
                                    className="
                                    text-[var(--foreground)]
                                    text-lg
                                    font-bold
                                "
                                >
                                    {item.title}
                                </h2>

                                <span
                                    className="
                                    bg-blue-600
                                    text-white
                                    px-3
                                    py-1
                                    rounded-xl
                                    font-semibold
                                "
                                >
                                    ₹{item.price}
                                </span>

                            </div>

                            <p
                                className="
                                text-[var(--muted)]
                                text-sm
                                mt-2
                                line-clamp-2
                            "
                            >
                                {item.description}
                            </p>

                            <div
                                className="
                                flex
                                justify-between
                                items-center
                                mt-4
                            "
                            >

                                <span
                                    className="
                                    bg-[var(--surface)]
                                    text-blue-300
                                    text-xs
                                    px-3
                                    py-1
                                    rounded-full
                                "
                                >
                                    {item.category.name}
                                </span>

                                <button
                                    className="
                                    bg-blue-600
                                    hover:bg-blue-700
                                    px-4
                                    py-2
                                    rounded-xl
                                    transition-all
                                "
                                >
                                    View
                                </button>

                            </div>

                        </div>

                    </div>

                ))

            ) : (

                <div
                    className="
                    h-[60vh]
                    flex
                    flex-col
                    justify-center
                    items-center
                    text-[var(--muted)]
                "
                >

                    <h2 className="text-2xl font-semibold text-[var(--foreground)]">
                        No Products Found
                    </h2>

                    <p className="mt-2 text-sm text-[var(--muted)]">
                        Try searching another product
                    </p>

                </div>

            )}

        </div>

    );

};

export default ProductsPage;