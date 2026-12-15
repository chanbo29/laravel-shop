import { Head, Link } from '@inertiajs/react';
import { ExternalLink, Package } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import {
    ORDER_STATUS_META,
    PAYMENT_METHOD_LABELS,
    formatMoney,
} from '@/lib/format';
import { home } from '@/routes';
import ordersRoutes from '@/routes/orders';
import type { Order } from '@/types';

export default function OrdersIndex({ orders }: { orders: Order[] }) {
    return (
        <>
            <Head title="My Orders" />

            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">
                            My Orders
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Track your order status and view past receipts.
                        </p>
                    </div>
                    <Button asChild>
                        <Link href={home()}>Shop More Items</Link>
                    </Button>
                </div>

                {orders.length === 0 ? (
                    <Card className="py-16 text-center">
                        <CardContent className="flex flex-col items-center">
                            <Package className="mb-3 size-10 text-muted-foreground" />
                            <h2 className="text-lg font-semibold">
                                No orders yet
                            </h2>
                            <p className="mt-1 text-sm text-muted-foreground">
                                Once you place an order, it will appear here.
                            </p>
                            <Button asChild className="mt-5">
                                <Link href={home()}>Explore Store</Link>
                            </Button>
                        </CardContent>
                    </Card>
                ) : (
                    <div className="space-y-4">
                        {orders.map((order) => {
                            const statusMeta = ORDER_STATUS_META[order.status];
                            return (
                                <Card key={order.id}>
                                    <CardHeader className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                                        <div>
                                            <div className="flex items-center gap-2.5">
                                                <CardTitle className="text-base">
                                                    {order.order_number}
                                                </CardTitle>
                                                <Badge
                                                    variant="outline"
                                                    className={
                                                        statusMeta.className
                                                    }
                                                >
                                                    {statusMeta.label}
                                                </Badge>
                                            </div>
                                            <CardDescription className="mt-1">
                                                {new Date(
                                                    order.created_at,
                                                ).toLocaleDateString()}{' '}
                                                ·{' '}
                                                {
                                                    PAYMENT_METHOD_LABELS[
                                                        order.payment_method
                                                    ]
                                                }{' '}
                                                · {order.items?.length ?? 0}{' '}
                                                items
                                            </CardDescription>
                                        </div>

                                        <div className="flex items-center gap-4">
                                            <span className="text-lg font-bold">
                                                {formatMoney(order.total_cents)}
                                            </span>
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                asChild
                                            >
                                                <Link
                                                    href={ordersRoutes.show(
                                                        order.order_number,
                                                    )}
                                                >
                                                    Receipt
                                                    <ExternalLink className="size-3.5" />
                                                </Link>
                                            </Button>
                                        </div>
                                    </CardHeader>
                                </Card>
                            );
                        })}
                    </div>
                )}
            </div>
        </>
    );
}

OrdersIndex.layout = {
    breadcrumbs: [
        {
            title: 'My Orders',
            href: ordersRoutes.index(),
        },
    ],
};
