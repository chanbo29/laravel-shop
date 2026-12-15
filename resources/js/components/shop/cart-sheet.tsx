import { Link, router, usePage } from '@inertiajs/react';
import {
    ArrowRight,
    Minus,
    Plus,
    ShoppingBag,
    Trash2,
    Truck,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import {
    Sheet,
    SheetClose,
    SheetContent,
    SheetDescription,
    SheetFooter,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from '@/components/ui/sheet';
import { formatMoney } from '@/lib/format';
import cartRoutes from '@/routes/cart';
import checkoutRoutes from '@/routes/checkout';
import productsRoutes from '@/routes/products';

export function CartSheet() {
    const { cart } = usePage().props;

    const freeShippingRemaining = Math.max(
        0,
        cart.free_shipping_threshold_cents - cart.subtotal_cents,
    );
    const shippingProgress = Math.min(
        100,
        Math.round(
            (cart.subtotal_cents / cart.free_shipping_threshold_cents) * 100,
        ),
    );

    const updateQuantity = (productId: number, nextQuantity: number) => {
        router.patch(
            cartRoutes.update(productId).url,
            { quantity: nextQuantity },
            { preserveScroll: true },
        );
    };

    const removeItem = (productId: number) => {
        router.delete(cartRoutes.destroy(productId).url, {
            preserveScroll: true,
        });
    };

    return (
        <Sheet>
            <SheetTrigger asChild>
                <Button
                    variant="outline"
                    size="sm"
                    className="relative cursor-pointer gap-2"
                >
                    <ShoppingBag className="size-4" />
                    <span className="hidden sm:inline">Cart</span>
                    {cart.count > 0 && (
                        <span className="inline-flex size-5 items-center justify-center rounded-full bg-primary text-[11px] font-semibold text-primary-foreground">
                            {cart.count}
                        </span>
                    )}
                </Button>
            </SheetTrigger>

            <SheetContent className="flex w-full flex-col gap-0 p-0 sm:max-w-md">
                <SheetHeader className="border-b px-5 py-4">
                    <SheetTitle className="flex items-center gap-2 text-base">
                        <ShoppingBag className="size-4" />
                        Shopping Cart ({cart.count})
                    </SheetTitle>
                    <SheetDescription>
                        Review your items or proceed directly to checkout.
                    </SheetDescription>
                </SheetHeader>

                {cart.items.length > 0 && (
                    <div className="border-b bg-muted/30 px-5 py-3">
                        <div className="mb-1.5 flex items-center gap-2 text-xs text-muted-foreground">
                            <Truck className="size-3.5 text-primary" />
                            {freeShippingRemaining === 0 ? (
                                <span className="font-medium text-emerald-600 dark:text-emerald-400">
                                    Unlocked free express shipping!
                                </span>
                            ) : (
                                <span>
                                    Add{' '}
                                    <strong className="text-foreground">
                                        {formatMoney(freeShippingRemaining)}
                                    </strong>{' '}
                                    more for free shipping
                                </span>
                            )}
                        </div>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                            <div
                                className="h-full rounded-full bg-primary transition-all duration-300"
                                style={{ width: `${shippingProgress}%` }}
                            />
                        </div>
                    </div>
                )}

                <div className="flex-1 overflow-y-auto px-5 py-4">
                    {cart.items.length === 0 ? (
                        <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                            <div className="mb-4 flex size-14 items-center justify-center rounded-full bg-muted">
                                <ShoppingBag className="size-6 text-muted-foreground" />
                            </div>
                            <p className="font-medium">Your cart is empty</p>
                            <p className="mt-1 max-w-[240px] text-xs text-muted-foreground">
                                Explore our curated collection and add your
                                favorites to get started.
                            </p>
                        </div>
                    ) : (
                        <div className="flex flex-col gap-4">
                            {cart.items.map((item) => (
                                <div
                                    key={item.product_id}
                                    className="flex gap-3.5 rounded-lg border border-border/60 p-3"
                                >
                                    <Link
                                        href={productsRoutes.show(item.slug)}
                                        className="size-18 shrink-0 overflow-hidden rounded-md bg-muted"
                                    >
                                        <img
                                            src={item.image_url}
                                            alt={item.name}
                                            className="h-full w-full object-cover"
                                        />
                                    </Link>
                                    <div className="flex min-w-0 flex-1 flex-col justify-between">
                                        <div className="flex items-start justify-between gap-2">
                                            <div className="min-w-0">
                                                <Link
                                                    href={productsRoutes.show(
                                                        item.slug,
                                                    )}
                                                    className="line-clamp-1 text-sm font-medium hover:underline"
                                                >
                                                    {item.name}
                                                </Link>
                                                <p className="text-xs text-muted-foreground">
                                                    {formatMoney(
                                                        item.unit_price_cents,
                                                    )}{' '}
                                                    each
                                                </p>
                                            </div>
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    removeItem(item.product_id)
                                                }
                                                className="text-muted-foreground transition-colors hover:text-destructive"
                                                aria-label={`Remove ${item.name}`}
                                            >
                                                <Trash2 className="size-4" />
                                            </button>
                                        </div>

                                        <div className="mt-2 flex items-center justify-between">
                                            <div className="inline-flex items-center rounded-md border">
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        updateQuantity(
                                                            item.product_id,
                                                            item.quantity - 1,
                                                        )
                                                    }
                                                    className="flex size-7 items-center justify-center text-muted-foreground hover:text-foreground"
                                                    aria-label="Decrease quantity"
                                                >
                                                    <Minus className="size-3" />
                                                </button>
                                                <span className="min-w-7 text-center text-xs font-medium">
                                                    {item.quantity}
                                                </span>
                                                <button
                                                    type="button"
                                                    disabled={
                                                        item.quantity >=
                                                        item.stock
                                                    }
                                                    onClick={() =>
                                                        updateQuantity(
                                                            item.product_id,
                                                            item.quantity + 1,
                                                        )
                                                    }
                                                    className="flex size-7 items-center justify-center text-muted-foreground hover:text-foreground disabled:opacity-40"
                                                    aria-label="Increase quantity"
                                                >
                                                    <Plus className="size-3" />
                                                </button>
                                            </div>

                                            <span className="text-sm font-semibold">
                                                {formatMoney(
                                                    item.line_total_cents,
                                                )}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {cart.items.length > 0 && (
                    <SheetFooter className="border-t bg-muted/20 p-5">
                        <div className="flex w-full flex-col gap-2 text-sm">
                            <div className="flex justify-between text-muted-foreground">
                                <span>Subtotal</span>
                                <span>{formatMoney(cart.subtotal_cents)}</span>
                            </div>
                            {cart.discount_cents > 0 && (
                                <div className="flex justify-between text-emerald-600 dark:text-emerald-400">
                                    <span>Discount ({cart.coupon_code})</span>
                                    <span>
                                        -{formatMoney(cart.discount_cents)}
                                    </span>
                                </div>
                            )}
                            <div className="flex justify-between text-muted-foreground">
                                <span>Shipping</span>
                                <span>
                                    {cart.shipping_cents === 0
                                        ? 'Free'
                                        : formatMoney(cart.shipping_cents)}
                                </span>
                            </div>
                            <Separator className="my-1" />
                            <div className="flex justify-between text-base font-bold">
                                <span>Total</span>
                                <span>{formatMoney(cart.total_cents)}</span>
                            </div>

                            <div className="mt-3 grid grid-cols-2 gap-2">
                                <SheetClose asChild>
                                    <Button variant="outline" asChild>
                                        <Link href={cartRoutes.index()}>
                                            View Cart
                                        </Link>
                                    </Button>
                                </SheetClose>
                                <SheetClose asChild>
                                    <Button asChild>
                                        <Link href={checkoutRoutes.index()}>
                                            Checkout
                                            <ArrowRight className="size-4" />
                                        </Link>
                                    </Button>
                                </SheetClose>
                            </div>
                        </div>
                    </SheetFooter>
                )}
            </SheetContent>
        </Sheet>
    );
}
