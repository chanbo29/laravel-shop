import { Head, Link, router, useForm, usePage } from '@inertiajs/react';
import {
    ArrowLeft,
    ArrowRight,
    Minus,
    Plus,
    ShoppingBag,
    Tag,
    Trash2,
    Truck,
    X,
} from 'lucide-react';
import InputError from '@/components/input-error';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardFooter,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { formatMoney } from '@/lib/format';
import { home } from '@/routes';
import cartRoutes from '@/routes/cart';
import checkoutRoutes from '@/routes/checkout';
import productsRoutes from '@/routes/products';

export default function CartIndex() {
    const { cart } = usePage().props;

    const couponForm = useForm({
        code: '',
    });

    const freeShippingRemaining = Math.max(
        0,
        cart.free_shipping_threshold_cents - cart.subtotal_cents,
    );

    const updateQuantity = (productId: number, quantity: number) => {
        router.patch(
            cartRoutes.update(productId).url,
            { quantity },
            { preserveScroll: true },
        );
    };

    const removeItem = (productId: number) => {
        router.delete(cartRoutes.destroy(productId).url, {
            preserveScroll: true,
        });
    };

    const submitCoupon = (e: React.FormEvent) => {
        e.preventDefault();
        couponForm.post(cartRoutes.coupon.apply().url, {
            preserveScroll: true,
            onSuccess: () => couponForm.reset('code'),
        });
    };

    const removeCoupon = () => {
        router.delete(cartRoutes.coupon.remove().url, {
            preserveScroll: true,
        });
    };

    return (
        <>
            <Head title="Shopping Cart" />

            <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
                <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">
                            Shopping Cart
                        </h1>
                        <p className="mt-1 text-sm text-muted-foreground">
                            {cart.count}{' '}
                            {cart.count === 1 ? 'item' : 'items'} in your bag
                        </p>
                    </div>
                    <Button variant="ghost" asChild>
                        <Link href={home()}>
                            <ArrowLeft className="size-4" />
                            Continue Shopping
                        </Link>
                    </Button>
                </div>

                {cart.items.length === 0 ? (
                    <Card className="py-16 text-center">
                        <CardContent className="flex flex-col items-center">
                            <div className="mb-4 flex size-16 items-center justify-center rounded-full bg-muted">
                                <ShoppingBag className="size-8 text-muted-foreground" />
                            </div>
                            <h2 className="text-xl font-semibold">
                                Your cart is empty
                            </h2>
                            <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                                Looks like you haven't added anything yet.
                                Explore our studio essentials to find your next
                                favorite item.
                            </p>
                            <Button asChild className="mt-6">
                                <Link href={home()}>Browse Catalog</Link>
                            </Button>
                        </CardContent>
                    </Card>
                ) : (
                    <div className="grid gap-8 lg:grid-cols-12">
                        {/* Line items */}
                        <div className="space-y-4 lg:col-span-8">
                            <div className="flex items-center gap-2.5 rounded-xl border bg-muted/30 px-4 py-3 text-sm">
                                <Truck className="size-4 text-primary" />
                                {freeShippingRemaining === 0 ? (
                                    <span className="font-medium text-emerald-600 dark:text-emerald-400">
                                        You qualify for complimentary express
                                        shipping!
                                    </span>
                                ) : (
                                    <span>
                                        Add{' '}
                                        <strong>
                                            {formatMoney(freeShippingRemaining)}
                                        </strong>{' '}
                                        more to unlock free shipping.
                                    </span>
                                )}
                            </div>

                            {cart.items.map((item) => (
                                <Card key={item.product_id} className="py-4">
                                    <CardContent className="flex flex-col gap-4 sm:flex-row sm:items-center">
                                        <Link
                                            href={productsRoutes.show(
                                                item.slug,
                                            )}
                                            className="size-24 shrink-0 overflow-hidden rounded-lg border bg-muted/40"
                                        >
                                            <img
                                                src={item.image_url}
                                                alt={item.name}
                                                className="h-full w-full object-cover"
                                            />
                                        </Link>

                                        <div className="min-w-0 flex-1 space-y-1">
                                            <p className="text-xs font-medium text-muted-foreground">
                                                {item.category_name} ·{' '}
                                                {item.sku}
                                            </p>
                                            <Link
                                                href={productsRoutes.show(
                                                    item.slug,
                                                )}
                                                className="block truncate text-base font-semibold hover:underline"
                                            >
                                                {item.name}
                                            </Link>
                                            <p className="text-sm text-muted-foreground">
                                                {formatMoney(
                                                    item.unit_price_cents,
                                                )}{' '}
                                                each
                                            </p>
                                        </div>

                                        <div className="flex items-center justify-between gap-4 sm:justify-end">
                                            <div className="inline-flex h-9 items-center rounded-md border">
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        updateQuantity(
                                                            item.product_id,
                                                            item.quantity - 1,
                                                        )
                                                    }
                                                    className="flex h-full w-9 items-center justify-center text-muted-foreground hover:text-foreground"
                                                    aria-label="Decrease quantity"
                                                >
                                                    <Minus className="size-3.5" />
                                                </button>
                                                <span className="min-w-8 text-center text-sm font-medium">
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
                                                    className="flex h-full w-9 items-center justify-center text-muted-foreground hover:text-foreground disabled:opacity-40"
                                                    aria-label="Increase quantity"
                                                >
                                                    <Plus className="size-3.5" />
                                                </button>
                                            </div>

                                            <div className="w-24 text-right font-semibold">
                                                {formatMoney(
                                                    item.line_total_cents,
                                                )}
                                            </div>

                                            <Button
                                                type="button"
                                                variant="ghost"
                                                size="icon"
                                                onClick={() =>
                                                    removeItem(item.product_id)
                                                }
                                                className="cursor-pointer text-muted-foreground hover:text-destructive"
                                                aria-label={`Remove ${item.name}`}
                                            >
                                                <Trash2 className="size-4" />
                                            </Button>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>

                        {/* Summary */}
                        <div className="lg:col-span-4">
                            <Card className="sticky top-24">
                                <CardHeader>
                                    <CardTitle>Order Summary</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    {/* Coupon form */}
                                    {cart.coupon_code ? (
                                        <div className="flex items-center justify-between rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-sm">
                                            <div className="flex items-center gap-2 font-medium text-emerald-700 dark:text-emerald-300">
                                                <Tag className="size-4" />
                                                <span>{cart.coupon_code}</span>
                                                <Badge variant="secondary">
                                                    Applied
                                                </Badge>
                                            </div>
                                            <button
                                                type="button"
                                                onClick={removeCoupon}
                                                className="text-muted-foreground hover:text-foreground"
                                                aria-label="Remove promo code"
                                            >
                                                <X className="size-4" />
                                            </button>
                                        </div>
                                    ) : (
                                        <form
                                            onSubmit={submitCoupon}
                                            className="space-y-1.5"
                                        >
                                            <div className="flex gap-2">
                                                <Input
                                                    value={couponForm.data.code}
                                                    onChange={(e) =>
                                                        couponForm.setData(
                                                            'code',
                                                            e.target.value,
                                                        )
                                                    }
                                                    placeholder="Promo code (SORA10)"
                                                />
                                                <Button
                                                    type="submit"
                                                    variant="outline"
                                                    disabled={
                                                        couponForm.processing
                                                    }
                                                    className="cursor-pointer"
                                                >
                                                    Apply
                                                </Button>
                                            </div>
                                            <InputError
                                                message={couponForm.errors.code}
                                            />
                                        </form>
                                    )}

                                    <Separator />

                                    <div className="space-y-2 text-sm">
                                        <div className="flex justify-between text-muted-foreground">
                                            <span>Subtotal</span>
                                            <span className="text-foreground">
                                                {formatMoney(
                                                    cart.subtotal_cents,
                                                )}
                                            </span>
                                        </div>
                                        {cart.discount_cents > 0 && (
                                            <div className="flex justify-between text-emerald-600 dark:text-emerald-400">
                                                <span>
                                                    Promo ({cart.coupon_code})
                                                </span>
                                                <span>
                                                    -
                                                    {formatMoney(
                                                        cart.discount_cents,
                                                    )}
                                                </span>
                                            </div>
                                        )}
                                        <div className="flex justify-between text-muted-foreground">
                                            <span>Shipping</span>
                                            <span className="text-foreground">
                                                {cart.shipping_cents === 0
                                                    ? 'Free'
                                                    : formatMoney(
                                                          cart.shipping_cents,
                                                      )}
                                            </span>
                                        </div>
                                        <Separator className="my-2" />
                                        <div className="flex justify-between text-base font-bold">
                                            <span>Total</span>
                                            <span>
                                                {formatMoney(cart.total_cents)}
                                            </span>
                                        </div>
                                    </div>
                                </CardContent>
                                <CardFooter>
                                    <Button
                                        size="lg"
                                        asChild
                                        className="w-full"
                                    >
                                        <Link href={checkoutRoutes.index()}>
                                            Proceed to Checkout
                                            <ArrowRight className="size-4" />
                                        </Link>
                                    </Button>
                                </CardFooter>
                            </Card>
                        </div>
                    </div>
                )}
            </div>
        </>
    );
}
