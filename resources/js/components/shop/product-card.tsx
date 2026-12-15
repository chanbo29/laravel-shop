import { Link, router } from '@inertiajs/react';
import { Check, ShoppingBag, Star } from 'lucide-react';
import { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { discountPercent, formatMoney } from '@/lib/format';
import cartRoutes from '@/routes/cart';
import productsRoutes from '@/routes/products';
import type { Product } from '@/types';

export function ProductCard({ product }: { product: Product }) {
    const [adding, setAdding] = useState(false);
    const [justAdded, setJustAdded] = useState(false);

    const discount = discountPercent(
        product.price_cents,
        product.compare_at_price_cents,
    );

    const handleAddToCart = (e: React.MouseEvent) => {
        e.preventDefault();
        if (adding || product.stock <= 0) {
            return;
        }

        setAdding(true);
        router.post(
            cartRoutes.store().url,
            { product_id: product.id, quantity: 1 },
            {
                preserveScroll: true,
                onFinish: () => setAdding(false),
                onSuccess: () => {
                    setJustAdded(true);
                    setTimeout(() => setJustAdded(false), 1500);
                },
            },
        );
    };

    return (
        <Card className="group flex flex-col gap-0 overflow-hidden border-border/70 py-0 transition-all duration-200 hover:-translate-y-0.5 hover:border-border hover:shadow-md">
            <Link
                href={productsRoutes.show(product.slug)}
                className="relative aspect-square overflow-hidden bg-muted/40"
            >
                <img
                    src={product.image_url}
                    alt={product.name}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />

                <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                    {product.badge && (
                        <Badge
                            variant={
                                product.badge === 'Sale'
                                    ? 'destructive'
                                    : 'default'
                            }
                            className="shadow-xs"
                        >
                            {product.badge}
                        </Badge>
                    )}
                    {discount !== null && (
                        <Badge
                            variant="secondary"
                            className="bg-background/90 text-foreground backdrop-blur-xs"
                        >
                            -{discount}%
                        </Badge>
                    )}
                </div>

                {product.stock <= 0 && (
                    <div className="absolute inset-0 flex items-center justify-center bg-background/70 backdrop-blur-[2px]">
                        <Badge variant="outline" className="bg-background">
                            Out of Stock
                        </Badge>
                    </div>
                )}
            </Link>

            <CardContent className="flex flex-1 flex-col gap-2 p-4">
                <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
                    <span className="truncate font-medium">
                        {product.category?.name ?? 'Collection'}
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-1 text-foreground">
                        <Star className="size-3.5 fill-amber-400 text-amber-400" />
                        <span className="font-medium">
                            {product.rating.toFixed(1)}
                        </span>
                        <span className="text-muted-foreground">
                            ({product.reviews_count})
                        </span>
                    </span>
                </div>

                <Link
                    href={productsRoutes.show(product.slug)}
                    className="line-clamp-1 font-semibold tracking-tight text-foreground transition-colors hover:text-primary"
                >
                    {product.name}
                </Link>

                <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                    {product.description}
                </p>

                <div className="mt-auto flex items-baseline gap-2 pt-2">
                    <span className="text-base font-bold tracking-tight">
                        {formatMoney(product.price_cents)}
                    </span>
                    {product.compare_at_price_cents && (
                        <span className="text-xs text-muted-foreground line-through">
                            {formatMoney(product.compare_at_price_cents)}
                        </span>
                    )}
                </div>
            </CardContent>

            <CardFooter className="border-t border-border/50 bg-muted/20 p-3">
                <Button
                    type="button"
                    size="sm"
                    variant={justAdded ? 'secondary' : 'default'}
                    disabled={adding || product.stock <= 0}
                    onClick={handleAddToCart}
                    className="w-full cursor-pointer"
                >
                    {justAdded ? (
                        <>
                            <Check className="size-4" />
                            Added to Cart
                        </>
                    ) : (
                        <>
                            <ShoppingBag className="size-4" />
                            {product.stock <= 0
                                ? 'Sold Out'
                                : adding
                                  ? 'Adding...'
                                  : 'Add to Cart'}
                        </>
                    )}
                </Button>
            </CardFooter>
        </Card>
    );
}
