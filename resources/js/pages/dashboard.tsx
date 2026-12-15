import { Head, Link, usePage } from '@inertiajs/react';
import {
    AlertTriangle,
    ArrowUpRight,
    ClipboardList,
    DollarSign,
    Package,
    ShoppingBag,
    Store,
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
import { ORDER_STATUS_META, formatMoney } from '@/lib/format';
import { dashboard, home } from '@/routes';
import adminRoutes from '@/routes/admin';
import ordersRoutes from '@/routes/orders';
import type { Order, Product } from '@/types';

type DashboardProps = {
    stats: {
        revenue_cents?: number;
        orders_count?: number;
        pending_orders_count?: number;
        products_count?: number;
        low_stock_count?: number;
        my_orders_count?: number;
        my_spent_cents?: number;
    };
    recentOrders: Order[];
    lowStockProducts: Product[];
};

export default function Dashboard({
    stats,
    recentOrders,
    lowStockProducts,
}: DashboardProps) {
    const { auth } = usePage().props;
    const isAdmin = Boolean(auth.user?.is_admin);

    return (
        <>
            <Head title="Dashboard" />

            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">
                            {isAdmin ? 'Store Operations' : 'Account Overview'}
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Welcome back, {auth.user?.name}.
                        </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        <Button variant="outline" asChild>
                            <Link href={home()}>
                                <Store className="size-4" />
                                Visit Storefront
                            </Link>
                        </Button>
                        {isAdmin && (
                            <Button asChild>
                                <Link href={adminRoutes.products.index()}>
                                    <ShoppingBag className="size-4" />
                                    Manage Products
                                </Link>
                            </Button>
                        )}
                    </div>
                </div>

                {isAdmin ? (
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between pb-2">
                                <CardDescription>Total Revenue</CardDescription>
                                <DollarSign className="size-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">
                                    {formatMoney(stats.revenue_cents ?? 0)}
                                </div>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between pb-2">
                                <CardDescription>Total Orders</CardDescription>
                                <ClipboardList className="size-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">
                                    {stats.orders_count ?? 0}
                                </div>
                                <p className="mt-1 text-xs text-muted-foreground">
                                    {stats.pending_orders_count ?? 0} awaiting
                                    fulfillment
                                </p>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between pb-2">
                                <CardDescription>
                                    Active Products
                                </CardDescription>
                                <ShoppingBag className="size-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">
                                    {stats.products_count ?? 0}
                                </div>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between pb-2">
                                <CardDescription>
                                    Low Stock Alerts
                                </CardDescription>
                                <AlertTriangle className="size-4 text-amber-500" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">
                                    {stats.low_stock_count ?? 0}
                                </div>
                                <p className="mt-1 text-xs text-muted-foreground">
                                    10 or fewer units remaining
                                </p>
                            </CardContent>
                        </Card>
                    </div>
                ) : (
                    <div className="grid gap-4 sm:grid-cols-2">
                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between pb-2">
                                <CardDescription>My Orders</CardDescription>
                                <Package className="size-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">
                                    {stats.my_orders_count ?? 0}
                                </div>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between pb-2">
                                <CardDescription>Total Spent</CardDescription>
                                <DollarSign className="size-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">
                                    {formatMoney(stats.my_spent_cents ?? 0)}
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                )}

                <div className="grid gap-6 lg:grid-cols-12">
                    <Card
                        className={
                            isAdmin ? 'lg:col-span-7' : 'lg:col-span-12'
                        }
                    >
                        <CardHeader className="flex flex-row items-center justify-between">
                            <div>
                                <CardTitle className="text-base">
                                    Recent Orders
                                </CardTitle>
                                <CardDescription>
                                    Latest store activity
                                </CardDescription>
                            </div>
                            <Button variant="ghost" size="sm" asChild>
                                <Link
                                    href={
                                        isAdmin
                                            ? adminRoutes.orders.index()
                                            : ordersRoutes.index()
                                    }
                                >
                                    View all
                                    <ArrowUpRight className="size-4" />
                                </Link>
                            </Button>
                        </CardHeader>
                        <CardContent>
                            {recentOrders.length === 0 ? (
                                <p className="py-6 text-center text-sm text-muted-foreground">
                                    No orders placed yet.
                                </p>
                            ) : (
                                <div className="divide-y">
                                    {recentOrders.map((order) => {
                                        const meta =
                                            ORDER_STATUS_META[order.status];
                                        return (
                                            <div
                                                key={order.id}
                                                className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0"
                                            >
                                                <div className="min-w-0">
                                                    <Link
                                                        href={ordersRoutes.show(
                                                            order.order_number,
                                                        )}
                                                        className="font-medium hover:underline"
                                                    >
                                                        {order.order_number}
                                                    </Link>
                                                    <p className="truncate text-xs text-muted-foreground">
                                                        {order.customer_name} ·{' '}
                                                        {order.items?.length ??
                                                            0}{' '}
                                                        items
                                                    </p>
                                                </div>
                                                <div className="flex items-center gap-3">
                                                    <Badge
                                                        variant="outline"
                                                        className={
                                                            meta.className
                                                        }
                                                    >
                                                        {meta.label}
                                                    </Badge>
                                                    <span className="font-semibold">
                                                        {formatMoney(
                                                            order.total_cents,
                                                        )}
                                                    </span>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    {isAdmin && (
                        <Card className="lg:col-span-5">
                            <CardHeader className="flex flex-row items-center justify-between">
                                <div>
                                    <CardTitle className="text-base">
                                        Inventory Watch
                                    </CardTitle>
                                    <CardDescription>
                                        Lowest stock products
                                    </CardDescription>
                                </div>
                                <Button variant="ghost" size="sm" asChild>
                                    <Link href={adminRoutes.products.index()}>
                                        Restock
                                        <ArrowUpRight className="size-4" />
                                    </Link>
                                </Button>
                            </CardHeader>
                            <CardContent>
                                <div className="divide-y">
                                    {lowStockProducts.map((product) => (
                                        <div
                                            key={product.id}
                                            className="flex items-center justify-between gap-3 py-2.5 first:pt-0 last:pb-0"
                                        >
                                            <div className="flex min-w-0 items-center gap-3">
                                                <img
                                                    src={product.image_url}
                                                    alt={product.name}
                                                    className="size-10 rounded border bg-muted object-cover"
                                                />
                                                <div className="min-w-0">
                                                    <p className="truncate text-sm font-medium">
                                                        {product.name}
                                                    </p>
                                                    <p className="text-xs text-muted-foreground">
                                                        {product.sku}
                                                    </p>
                                                </div>
                                            </div>
                                            <Badge
                                                variant={
                                                    product.stock <= 5
                                                        ? 'destructive'
                                                        : 'secondary'
                                                }
                                            >
                                                {product.stock} left
                                            </Badge>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    )}
                </div>
            </div>
        </>
    );
}

Dashboard.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: dashboard(),
        },
    ],
};
