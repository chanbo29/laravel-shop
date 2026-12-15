import { Head, Link, router } from '@inertiajs/react';
import {
    ArrowLeft,
    Check,
    Minus,
    Plus,
    ShieldCheck,
    ShoppingBag,
    Star,
    Truck,
    Zap,
} from 'lucide-react';
import { useState } from 'react';
import { ProductCard } from '@/components/shop/product-card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { discountPercent, formatMoney } from '@/lib/format';
import { home } from '@/routes';
import cartRoutes from '@/routes/cart';
import checkoutRoutes from '@/routes/checkout';
import type { Product } from '@/types';

export default function ProductShow({
    product,
    relatedProducts,
}: {
    product: Product;
    relatedProducts: Product[];
}) {
    const [quantity, setQuantity] = useState(1);
    const [submitting, setSubmitting] = useState(false);

    const discount = discountPercent(
        product.price_cents,
        product.compare_at_price_cents,
    );

    const handleAddToCart = (redirectToCheckout = false) => {
        if (submitting || product.stock <= 0) {
            return;
        }
        setSubmitting(true);
        router.post(
            cartRoutes.store().url,
            { product_id: product.id, quantity },
            {
                preserveScroll: !redirectToCheckout,
                onFinish: () => setSubmitting(false),
                onSuccess: () => {
                    if (redirectToCheckout) {
                        router.visit(checkoutRoutes.index().url);
                    }
                },
            },
        );
    };

    return (
        <>
            <Head title={product.name} />

            <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
                {/* Breadcrumb */}
                <div className="mb-6 flex items-center gap-2 text-sm text-muted-foreground">
                    <Link
                        href={home()}
                        className="inline-flex items-center gap-1.5 hover:text-foreground"
                    >
                        <ArrowLeft className="size-4" />
                        Shop
                    </Link>
                    {product.category && (
                        <>
                            <span>/</span>
                            <Link
                                href={home({
                                    query: { category: product.category.slug },
                                })}
                                className="hover:text-foreground"
                            >
                                {product.category.name}
                            </Link>
                        </>
                    )}
                    <span>/</span>
                    <span className="truncate font-medium text-foreground">
                        {product.name}
                    </span>
                </div>

                {/* Product Main Grid */}
                <div className="grid gap-10 lg:grid-cols-12">
                    <div className="lg:col-span-6">
                        <div className="relative aspect-square overflow-hidden rounded-2xl border bg-muted/30">
                            <img
                                src={product.image_url}
                                alt={product.name}
                                className="h-full w-full object-cover"
                            />
                            <div className="absolute top-4 left-4 flex gap-2">
                                {product.badge && (
                                    <Badge
                                        variant={
                                            product.badge === 'Sale'
                                                ? 'destructive'
                                                : 'default'
                                        }
                                    >
                                        {product.badge}
                                    </Badge>
                                )}
                                {discount !== null && (
                                    <Badge variant="secondary">
                                        Save {discount}%
                                    </Badge>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col gap-5 lg:col-span-6">
                        <div className="space-y-2">
                            <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
                                <span className="font-mono tracking-wider uppercase">
                                    SKU: {product.sku}
                                </span>
                                <span className="inline-flex items-center gap-1 text-sm text-foreground">
                                    <Star className="size-4 fill-amber-400 text-amber-400" />
                                    <span className="font-semibold">
                                        {product.rating.toFixed(1)}
                                    </span>
                                    <span className="text-muted-foreground">
                                        ({product.reviews_count} reviews)
                                    </span>
                                </span>
                            </div>

                            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                                {product.name}
                            </h1>
                        </div>

                        <div className="flex items-baseline gap-3">
                            <span className="text-3xl font-bold tracking-tight">
                                {formatMoney(product.price_cents)}
                            </span>
                            {product.compare_at_price_cents && (
                                <span className="text-lg text-muted-foreground line-through">
                                    {formatMoney(
                                        product.compare_at_price_cents,
                                    )}
                                </span>
                            )}
                            {product.compare_at_price_cents && (
                                <Badge variant="secondary">
                                    You save{' '}
                                    {formatMoney(
                                        product.compare_at_price_cents -
                                            product.price_cents,
                                    )}
                                </Badge>
                            )}
                        </div>

                        <p className="leading-relaxed text-muted-foreground">
                            {product.description}
                        </p>

                        <div className="flex items-center gap-2 text-sm">
                            {product.stock > 0 ? (
                                <span className="inline-flex items-center gap-1.5 font-medium text-emerald-600 dark:text-emerald-400">
                                    <Check className="size-4" />
                                    In stock ({product.stock} ready to ship)
                                </span>
                            ) : (
                                <span className="font-medium text-destructive">
                                    Currently out of stock
                                </span>
                            )}
                        </div>

                        <Separator />

                        {/* Quantity + Actions */}
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                            <div className="inline-flex h-11 items-center rounded-lg border bg-background">
                                <button
                                    type="button"
                                    onClick={() =>
                                        setQuantity((q) => Math.max(1, q - 1))
                                    }
                                    className="flex h-full w-11 items-center justify-center text-muted-foreground hover:text-foreground"
                                    aria-label="Decrease quantity"
                                >
                                    <Minus className="size-4" />
                                </button>
                                <span className="min-w-10 text-center text-sm font-semibold">
                                    {quantity}
                                </span>
                                <button
                                    type="button"
                                    disabled={quantity >= product.stock}
                                    onClick={() =>
                                        setQuantity((q) =>
                                            Math.min(product.stock, q + 1),
                                        )
                                    }
                                    className="flex h-full w-11 items-center justify-center text-muted-foreground hover:text-foreground disabled:opacity-40"
                                    aria-label="Increase quantity"
                                >
                                    <Plus className="size-4" />
                                </button>
                            </div>

                            <Button
                                type="button"
                                size="lg"
                                disabled={submitting || product.stock <= 0}
                                onClick={() => handleAddToCart(false)}
                                className="h-11 flex-1 cursor-pointer"
                            >
                                <ShoppingBag className="size-4" />
                                Add to Cart ·{' '}
                                {formatMoney(product.price_cents * quantity)}
                            </Button>

                            <Button
                                type="button"
                                size="lg"
                                variant="secondary"
                                disabled={submitting || product.stock <= 0}
                                onClick={() => handleAddToCart(true)}
                                className="h-11 cursor-pointer"
                            >
                                <Zap className="size-4" />
                                Buy Now
                            </Button>
                        </div>

                        <div className="grid gap-3 rounded-xl border bg-muted/30 p-4 text-sm sm:grid-cols-2">
                            <div className="flex items-center gap-2.5">
                                <Truck className="size-4 text-primary" />
                                <span>Free shipping on orders over $100</span>
                            </div>
                            <div className="flex items-center gap-2.5">
                                <ShieldCheck className="size-4 text-primary" />
                                <span>2-year warranty &amp; 30-day returns</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Related Products */}
                {relatedProducts.length > 0 && (
                    <section className="mt-16 border-t pt-12">
                        <div className="mb-6 flex items-center justify-between">
                            <h2 className="text-xl font-bold tracking-tight">
                                More in {product.category?.name}
                            </h2>
                            <Link
                                href={home({
                                    query: {
                                        category: product.category?.slug,
                                    },
                                })}
                                className="text-sm font-medium text-primary hover:underline"
                            >
                                View all
                            </Link>
                        </div>
                        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                            {relatedProducts.map((related) => (
                                <ProductCard
                                    key={related.id}
                                    product={related}
                                />
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </>
    );
}
