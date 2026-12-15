import { Head, Link, router } from '@inertiajs/react';
import { ExternalLink } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import {
    ORDER_STATUS_META,
    PAYMENT_METHOD_LABELS,
    formatMoney,
} from '@/lib/format';
import adminRoutes from '@/routes/admin';
import ordersRoutes from '@/routes/orders';
import type { Order, OrderStatus } from '@/types';

const STATUS_TABS: { value: string; label: string }[] = [
    { value: 'all', label: 'All' },
    { value: 'pending', label: 'Pending' },
    { value: 'processing', label: 'Processing' },
    { value: 'shipped', label: 'Shipped' },
    { value: 'delivered', label: 'Delivered' },
    { value: 'cancelled', label: 'Cancelled' },
];

export default function AdminOrders({
    orders,
    filters,
}: {
    orders: Order[];
    filters: { status: string };
}) {
    const filterByStatus = (status: string) => {
        router.get(
            adminRoutes.orders.index().url,
            status === 'all' ? {} : { status },
            { preserveState: true },
        );
    };

    const updateStatus = (orderId: number, status: OrderStatus) => {
        router.patch(
            adminRoutes.orders.status(orderId).url,
            { status },
            { preserveScroll: true },
        );
    };

    return (
        <>
            <Head title="Manage Orders" />

            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">
                            Orders Fulfillment
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Review customer orders and update shipping statuses.
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                        {STATUS_TABS.map((tab) => (
                            <Button
                                key={tab.value}
                                type="button"
                                size="sm"
                                variant={
                                    filters.status === tab.value
                                        ? 'default'
                                        : 'outline'
                                }
                                onClick={() => filterByStatus(tab.value)}
                                className="cursor-pointer rounded-full"
                            >
                                {tab.label}
                            </Button>
                        ))}
                    </div>
                </div>

                <Card className="overflow-hidden py-0">
                    <CardContent className="p-0">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm">
                                <thead className="border-b bg-muted/40 text-xs uppercase text-muted-foreground">
                                    <tr>
                                        <th className="px-4 py-3 font-medium">
                                            Order
                                        </th>
                                        <th className="px-4 py-3 font-medium">
                                            Customer
                                        </th>
                                        <th className="px-4 py-3 font-medium">
                                            Payment
                                        </th>
                                        <th className="px-4 py-3 font-medium">
                                            Total
                                        </th>
                                        <th className="px-4 py-3 font-medium">
                                            Status
                                        </th>
                                        <th className="px-4 py-3 text-right font-medium">
                                            Receipt
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y">
                                    {orders.length === 0 ? (
                                        <tr>
                                            <td
                                                colSpan={6}
                                                className="px-4 py-12 text-center text-muted-foreground"
                                            >
                                                No orders found for this filter.
                                            </td>
                                        </tr>
                                    ) : (
                                        orders.map((order) => {
                                            const meta =
                                                ORDER_STATUS_META[order.status];
                                            return (
                                                <tr
                                                    key={order.id}
                                                    className="hover:bg-muted/20"
                                                >
                                                    <td className="px-4 py-3">
                                                        <div className="font-semibold">
                                                            {order.order_number}
                                                        </div>
                                                        <div className="text-xs text-muted-foreground">
                                                            {new Date(
                                                                order.created_at,
                                                            ).toLocaleDateString()}{' '}
                                                            ·{' '}
                                                            {order.items
                                                                ?.length ??
                                                                0}{' '}
                                                            items
                                                        </div>
                                                    </td>
                                                    <td className="px-4 py-3">
                                                        <div className="font-medium">
                                                            {
                                                                order.customer_name
                                                            }
                                                        </div>
                                                        <div className="text-xs text-muted-foreground">
                                                            {
                                                                order.shipping_city
                                                            }
                                                            ,{' '}
                                                            {
                                                                order.shipping_country
                                                            }
                                                        </div>
                                                    </td>
                                                    <td className="px-4 py-3 text-muted-foreground">
                                                        {
                                                            PAYMENT_METHOD_LABELS[
                                                                order
                                                                    .payment_method
                                                            ]
                                                        }
                                                    </td>
                                                    <td className="px-4 py-3 font-semibold">
                                                        {formatMoney(
                                                            order.total_cents,
                                                        )}
                                                    </td>
                                                    <td className="px-4 py-3">
                                                        <div className="flex items-center gap-2">
                                                            <Badge
                                                                variant="outline"
                                                                className={
                                                                    meta.className
                                                                }
                                                            >
                                                                {meta.label}
                                                            </Badge>
                                                            <Select
                                                                value={
                                                                    order.status
                                                                }
                                                                onValueChange={(
                                                                    val,
                                                                ) =>
                                                                    updateStatus(
                                                                        order.id,
                                                                        val as OrderStatus,
                                                                    )
                                                                }
                                                            >
                                                                <SelectTrigger className="h-8 w-32 text-xs">
                                                                    <SelectValue />
                                                                </SelectTrigger>
                                                                <SelectContent>
                                                                    <SelectItem value="pending">
                                                                        Pending
                                                                    </SelectItem>
                                                                    <SelectItem value="processing">
                                                                        Processing
                                                                    </SelectItem>
                                                                    <SelectItem value="shipped">
                                                                        Shipped
                                                                    </SelectItem>
                                                                    <SelectItem value="delivered">
                                                                        Delivered
                                                                    </SelectItem>
                                                                    <SelectItem value="cancelled">
                                                                        Cancelled
                                                                    </SelectItem>
                                                                </SelectContent>
                                                            </Select>
                                                        </div>
                                                    </td>
                                                    <td className="px-4 py-3 text-right">
                                                        <Button
                                                            variant="ghost"
                                                            size="sm"
                                                            asChild
                                                        >
                                                            <Link
                                                                href={ordersRoutes.show(
                                                                    order.order_number,
                                                                )}
                                                            >
                                                                <ExternalLink className="size-4" />
                                                            </Link>
                                                        </Button>
                                                    </td>
                                                </tr>
                                            );
                                        })
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </>
    );
}

AdminOrders.layout = {
    breadcrumbs: [
        {
            title: 'Manage Orders',
            href: adminRoutes.orders.index(),
        },
    ],
};
