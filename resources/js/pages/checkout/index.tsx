import { Head, Link, useForm, usePage } from '@inertiajs/react';
import {
    ArrowLeft,
    Banknote,
    CreditCard,
    Lock,
    QrCode,
    ShieldCheck,
} from 'lucide-react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Textarea } from '@/components/ui/textarea';
import { formatMoney } from '@/lib/format';
import { cn } from '@/lib/utils';
import cartRoutes from '@/routes/cart';
import checkoutRoutes from '@/routes/checkout';

const PAYMENT_OPTIONS = [
    {
        id: 'card' as const,
        title: 'Credit / Debit Card',
        subtitle: 'Visa, Mastercard, UnionPay',
        icon: CreditCard,
    },
    {
        id: 'aba_khqr' as const,
        title: 'ABA Pay / KHQR',
        subtitle: 'Instant QR bank transfer',
        icon: QrCode,
    },
    {
        id: 'cod' as const,
        title: 'Cash on Delivery',
        subtitle: 'Pay upon courier arrival',
        icon: Banknote,
    },
];

export default function CheckoutIndex() {
    const { auth, cart } = usePage().props;

    const form = useForm({
        customer_name: auth.user?.name ?? '',
        customer_email: auth.user?.email ?? '',
        customer_phone: '',
        shipping_address: '',
        shipping_city: 'Phnom Penh',
        shipping_postal_code: '120000',
        shipping_country: 'Cambodia',
        payment_method: 'card' as 'card' | 'aba_khqr' | 'cod',
        notes: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        form.post(checkoutRoutes.store().url);
    };

    return (
        <>
            <Head title="Checkout" />

            <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
                <div className="mb-8 flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">
                            Checkout
                        </h1>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Complete your shipping details and choose your
                            payment method.
                        </p>
                    </div>
                    <Button variant="ghost" asChild>
                        <Link href={cartRoutes.index()}>
                            <ArrowLeft className="size-4" />
                            Back to Cart
                        </Link>
                    </Button>
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="grid gap-8 lg:grid-cols-12"
                >
                    {/* Left Form */}
                    <div className="space-y-6 lg:col-span-7">
                        <Card>
                            <CardHeader>
                                <CardTitle>Contact Information</CardTitle>
                                <CardDescription>
                                    We will send your order confirmation and
                                    tracking updates here.
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="grid gap-4 sm:grid-cols-2">
                                <div className="space-y-2 sm:col-span-2">
                                    <Label htmlFor="customer_name">
                                        Full Name
                                    </Label>
                                    <Input
                                        id="customer_name"
                                        value={form.data.customer_name}
                                        onChange={(e) =>
                                            form.setData(
                                                'customer_name',
                                                e.target.value,
                                            )
                                        }
                                        placeholder="Sokha Lin"
                                        required
                                    />
                                    <InputError
                                        message={form.errors.customer_name}
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="customer_email">
                                        Email Address
                                    </Label>
                                    <Input
                                        id="customer_email"
                                        type="email"
                                        value={form.data.customer_email}
                                        onChange={(e) =>
                                            form.setData(
                                                'customer_email',
                                                e.target.value,
                                            )
                                        }
                                        placeholder="you@example.com"
                                        required
                                    />
                                    <InputError
                                        message={form.errors.customer_email}
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="customer_phone">
                                        Phone Number
                                    </Label>
                                    <Input
                                        id="customer_phone"
                                        value={form.data.customer_phone}
                                        onChange={(e) =>
                                            form.setData(
                                                'customer_phone',
                                                e.target.value,
                                            )
                                        }
                                        placeholder="+855 12 345 678"
                                        required
                                    />
                                    <InputError
                                        message={form.errors.customer_phone}
                                    />
                                </div>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle>Shipping Address</CardTitle>
                            </CardHeader>
                            <CardContent className="grid gap-4 sm:grid-cols-2">
                                <div className="space-y-2 sm:col-span-2">
                                    <Label htmlFor="shipping_address">
                                        Street Address
                                    </Label>
                                    <Input
                                        id="shipping_address"
                                        value={form.data.shipping_address}
                                        onChange={(e) =>
                                            form.setData(
                                                'shipping_address',
                                                e.target.value,
                                            )
                                        }
                                        placeholder="House 14, Street 240, Sangkat Chaktomuk"
                                        required
                                    />
                                    <InputError
                                        message={form.errors.shipping_address}
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="shipping_city">City</Label>
                                    <Input
                                        id="shipping_city"
                                        value={form.data.shipping_city}
                                        onChange={(e) =>
                                            form.setData(
                                                'shipping_city',
                                                e.target.value,
                                            )
                                        }
                                        required
                                    />
                                    <InputError
                                        message={form.errors.shipping_city}
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="shipping_postal_code">
                                        Postal Code
                                    </Label>
                                    <Input
                                        id="shipping_postal_code"
                                        value={form.data.shipping_postal_code}
                                        onChange={(e) =>
                                            form.setData(
                                                'shipping_postal_code',
                                                e.target.value,
                                            )
                                        }
                                        required
                                    />
                                    <InputError
                                        message={
                                            form.errors.shipping_postal_code
                                        }
                                    />
                                </div>

                                <div className="space-y-2 sm:col-span-2">
                                    <Label htmlFor="shipping_country">
                                        Country
                                    </Label>
                                    <Input
                                        id="shipping_country"
                                        value={form.data.shipping_country}
                                        onChange={(e) =>
                                            form.setData(
                                                'shipping_country',
                                                e.target.value,
                                            )
                                        }
                                        required
                                    />
                                    <InputError
                                        message={form.errors.shipping_country}
                                    />
                                </div>

                                <div className="space-y-2 sm:col-span-2">
                                    <Label htmlFor="notes">
                                        Delivery Notes (optional)
                                    </Label>
                                    <Textarea
                                        id="notes"
                                        value={form.data.notes}
                                        onChange={(e) =>
                                            form.setData(
                                                'notes',
                                                e.target.value,
                                            )
                                        }
                                        placeholder="Gate code, drop-off instructions, or preferred delivery time..."
                                    />
                                    <InputError message={form.errors.notes} />
                                </div>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle>Payment Method</CardTitle>
                            </CardHeader>
                            <CardContent className="grid gap-3 sm:grid-cols-3">
                                {PAYMENT_OPTIONS.map((option) => {
                                    const Icon = option.icon;
                                    const active =
                                        form.data.payment_method === option.id;

                                    return (
                                        <button
                                            key={option.id}
                                            type="button"
                                            onClick={() =>
                                                form.setData(
                                                    'payment_method',
                                                    option.id,
                                                )
                                            }
                                            className={cn(
                                                'flex cursor-pointer flex-col items-start gap-2 rounded-xl border p-4 text-left transition-all',
                                                active
                                                    ? 'border-primary bg-primary/5 ring-2 ring-primary/20'
                                                    : 'border-border hover:border-foreground/30',
                                            )}
                                        >
                                            <Icon className="size-5 text-primary" />
                                            <div>
                                                <div className="text-sm font-semibold">
                                                    {option.title}
                                                </div>
                                                <div className="text-xs text-muted-foreground">
                                                    {option.subtitle}
                                                </div>
                                            </div>
                                        </button>
                                    );
                                })}
                            </CardContent>
                        </Card>
                    </div>

                    {/* Right Summary */}
                    <div className="lg:col-span-5">
                        <Card className="sticky top-24">
                            <CardHeader>
                                <CardTitle>Order Review</CardTitle>
                                <CardDescription>
                                    {cart.count}{' '}
                                    {cart.count === 1 ? 'item' : 'items'}
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="max-h-72 space-y-3 overflow-y-auto pr-1">
                                    {cart.items.map((item) => (
                                        <div
                                            key={item.product_id}
                                            className="flex items-center gap-3"
                                        >
                                            <div className="relative size-14 shrink-0 overflow-hidden rounded-md border bg-muted">
                                                <img
                                                    src={item.image_url}
                                                    alt={item.name}
                                                    className="h-full w-full object-cover"
                                                />
                                            </div>
                                            <div className="min-w-0 flex-1">
                                                <p className="truncate text-sm font-medium">
                                                    {item.name}
                                                </p>
                                                <p className="text-xs text-muted-foreground">
                                                    Qty: {item.quantity}
                                                </p>
                                            </div>
                                            <span className="text-sm font-semibold">
                                                {formatMoney(
                                                    item.line_total_cents,
                                                )}
                                            </span>
                                        </div>
                                    ))}
                                </div>

                                <Separator />

                                <div className="space-y-2 text-sm">
                                    <div className="flex justify-between text-muted-foreground">
                                        <span>Subtotal</span>
                                        <span className="text-foreground">
                                            {formatMoney(cart.subtotal_cents)}
                                        </span>
                                    </div>
                                    {cart.discount_cents > 0 && (
                                        <div className="flex justify-between text-emerald-600 dark:text-emerald-400">
                                            <span>
                                                Discount ({cart.coupon_code})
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
                                        <span>Total Due</span>
                                        <span>
                                            {formatMoney(cart.total_cents)}
                                        </span>
                                    </div>
                                </div>

                                <Button
                                    type="submit"
                                    size="lg"
                                    disabled={form.processing}
                                    className="w-full cursor-pointer"
                                >
                                    <Lock className="size-4" />
                                    {form.processing
                                        ? 'Placing Order...'
                                        : `Place Order · ${formatMoney(cart.total_cents)}`}
                                </Button>

                                <p className="flex items-center justify-center gap-1.5 text-center text-xs text-muted-foreground">
                                    <ShieldCheck className="size-3.5 text-primary" />
                                    Encrypted demo checkout · Stock reserved on
                                    confirmation
                                </p>
                            </CardContent>
                        </Card>
                    </div>
                </form>
            </div>
        </>
    );
}
