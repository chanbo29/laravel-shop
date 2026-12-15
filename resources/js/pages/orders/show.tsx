import { Head, Link, usePage } from '@inertiajs/react';
import {
    ArrowLeft,
    CheckCircle2,
    MapPin,
    Package,
    Receipt,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import {
    ORDER_STATUS_META,
    PAYMENT_METHOD_LABELS,
    formatMoney,
} from '@/lib/format';
import { home } from '@/routes';
import ordersRoutes from '@/routes/orders';
import type { Order } from '@/types';

export default function OrderShow({ order }: { order: Order }) {
    const { auth } = usePage().props;
    const statusMeta = ORDER_STATUS_META[order.status];

    return (
        <>
            <Head title={`Order ${order.order_number}`} />

            <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
                <div className="mb-8 flex flex-col gap-4 rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-6 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-start gap-4">
                        <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                            <CheckCircle2 className="size-6" />
                        </div>
                        <div>
                            <div className="flex flex-wrap items-center gap-2">
                                <h1 className="text-2xl font-bold tracking-tight">
                                    Order {order.order_number}
                                </h1>
                                <Badge
                                    variant="outline"
                                    className={statusMeta.className}
                                >
                                    {statusMeta.label}
                                </Badge>
                            </div>
                            <p className="mt-1 text-sm text-muted-foreground">
                                Placed on{' '}
                                {new Date(order.created_at).toLocaleString()} ·
                                Confirmation sent to {order.customer_email}
                            </p>
                        </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        {auth.user && (
                            <Button variant="outline" size="sm" asChild>
                                <Link href={ordersRoutes.index()}>
                                    <Package className="size-4" />
                                    My Orders
                                </Link>
                            </Button>
                        )}
                        <Button size="sm" asChild>
                            <Link href={home()}>
                                <ArrowLeft className="size-4" />
                                Continue Shopping
                            </Link>
                        </Button>
                    </div>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-base">
                                <MapPin className="size-4 text-primary" />
                                Shipping Details
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-1 text-sm">
                            <p className="font-semibold">
                                {order.customer_name}
                            </p>
                            <p className="text-muted-foreground">
                                {order.customer_phone}
                            </p>
                            <p className="text-muted-foreground">
                                {order.shipping_address}
                            </p>
                            <p className="text-muted-foreground">
                                {order.shipping_city},{' '}
                                {order.shipping_postal_code}
                            </p>
                            <p className="text-muted-foreground">
                                {order.shipping_country}
                            </p>
                            {order.notes && (
                                <p className="pt-2 text-xs text-muted-foreground italic">
                                    Note: {order.notes}
                                </p>
                            )}
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-base">
                                <Receipt className="size-4 text-primary" />
                                Payment Summary
                            </CardTitle>
                            <CardDescription>
                                Method:{' '}
                                {PAYMENT_METHOD_LABELS[order.payment_method]}
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-2 text-sm">
                            <div className="flex justify-between text-muted-foreground">
                                <span>Subtotal</span>
                                <span className="text-foreground">
                                    {formatMoney(order.subtotal_cents)}
                                </span>
                            </div>
                            {order.discount_cents > 0 && (
                                <div className="flex justify-between text-emerald-600 dark:text-emerald-400">
                                    <span>Discount</span>
                                    <span>
                                        -{formatMoney(order.discount_cents)}
                                    </span>
                                </div>
                            )}
                            <div className="flex justify-between text-muted-foreground">
                                <span>Shipping</span>
                                <span className="text-foreground">
                                    {order.shipping_cents === 0
                                        ? 'Free'
                                        : formatMoney(order.shipping_cents)}
                                </span>
                            </div>
                            <Separator className="my-2" />
                            <div className="flex justify-between text-base font-bold">
                                <span>Total Paid</span>
                                <span>{formatMoney(order.total_cents)}</span>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <Card className="mt-6">
                    <CardHeader>
                        <CardTitle className="text-base">
                            Items Purchased ({order.items?.length ?? 0})
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="divide-y">
                        {order.items?.map((item) => (
                            <div
                                key={item.id}
                                className="flex items-center gap-4 py-3 first:pt-0 last:pb-0"
                            >
                                <img
                                    src={item.product_image}
                                    alt={item.product_name}
                                    className="size-16 rounded-md border bg-muted object-cover"
                                />
                                <div className="min-w-0 flex-1">
                                    <p className="font-medium">
                                        {item.product_name}
                                    </p>
                                    <p className="text-xs text-muted-foreground">
                                        {formatMoney(item.unit_price_cents)} ×{' '}
                                        {item.quantity}
                                    </p>
                                </div>
                                <span className="font-semibold">
                                    {formatMoney(item.line_total_cents)}
                                </span>
                            </div>
                        ))}
                    </CardContent>
                </Card>
            </div>
        </>
    );
}
