import { Link, router, usePage } from '@inertiajs/react';
import {
    LayoutDashboard,
    LogOut,
    Moon,
    Package,
    Search,
    ShoppingBag,
    Sun,
    User as UserIcon,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { CartSheet } from '@/components/shop/cart-sheet';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import { useAppearance } from '@/hooks/use-appearance';
import { dashboard, home, login, logout, register } from '@/routes';
import adminRoutes from '@/routes/admin';
import ordersRoutes from '@/routes/orders';

export default function StoreLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const { auth, flash, name, navCategories } = usePage().props;
    const { resolvedAppearance, updateAppearance } = useAppearance();
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        if (flash?.success) {
            toast.success(flash.success);
        }
        if (flash?.error) {
            toast.error(flash.error);
        }
    }, [flash?.success, flash?.error]);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        router.get(
            home().url,
            searchQuery.trim() ? { search: searchQuery.trim() } : {},
            { preserveState: true },
        );
    };

    const toggleTheme = () => {
        updateAppearance(resolvedAppearance === 'dark' ? 'light' : 'dark');
    };

    return (
        <div className="flex min-h-screen flex-col bg-background text-foreground">
            {/* Top announcement bar */}
            <div className="border-b bg-primary px-4 py-1.5 text-center text-xs font-medium text-primary-foreground">
                Free express shipping on orders over $100 · Use code{' '}
                <span className="rounded bg-primary-foreground/15 px-1.5 py-0.5 font-mono">
                    SORA10
                </span>{' '}
                for 10% off
            </div>

            {/* Sticky navigation */}
            <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur-md">
                <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center gap-6">
                        <Link
                            href={home()}
                            className="flex items-center gap-2.5 font-bold tracking-tight"
                        >
                            <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                                <ShoppingBag className="size-4" />
                            </span>
                            <span className="text-lg">{name}</span>
                        </Link>

                        <nav className="hidden items-center gap-1 lg:flex">
                            <Link
                                href={home()}
                                className="rounded-md px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                            >
                                All Products
                            </Link>
                            {navCategories.map((category) => (
                                <Link
                                    key={category.id}
                                    href={home({
                                        query: { category: category.slug },
                                    })}
                                    className="rounded-md px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                                >
                                    {category.name}
                                </Link>
                            ))}
                        </nav>
                    </div>

                    <div className="flex items-center gap-2.5">
                        <form
                            onSubmit={handleSearch}
                            className="relative hidden w-56 md:block lg:w-64"
                        >
                            <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                            <Input
                                type="search"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Search products..."
                                className="h-9 pl-9"
                            />
                        </form>

                        <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            onClick={toggleTheme}
                            aria-label="Toggle theme"
                            className="cursor-pointer"
                        >
                            {resolvedAppearance === 'dark' ? (
                                <Sun className="size-4" />
                            ) : (
                                <Moon className="size-4" />
                            )}
                        </Button>

                        <CartSheet />

                        {auth.user ? (
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        className="cursor-pointer gap-2 px-2"
                                    >
                                        <Avatar className="size-7">
                                            <AvatarFallback className="text-xs font-semibold">
                                                {auth.user.name
                                                    .slice(0, 2)
                                                    .toUpperCase()}
                                            </AvatarFallback>
                                        </Avatar>
                                        <span className="hidden max-w-28 truncate text-sm font-medium sm:inline">
                                            {auth.user.name}
                                        </span>
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent
                                    align="end"
                                    className="w-52"
                                >
                                    <DropdownMenuLabel>
                                        <div className="flex flex-col">
                                            <span className="font-medium">
                                                {auth.user.name}
                                            </span>
                                            <span className="text-xs font-normal text-muted-foreground">
                                                {auth.user.email}
                                            </span>
                                        </div>
                                    </DropdownMenuLabel>
                                    <DropdownMenuSeparator />
                                    <DropdownMenuItem asChild>
                                        <Link href={dashboard()}>
                                            <LayoutDashboard className="size-4" />
                                            {auth.user.is_admin
                                                ? 'Admin Dashboard'
                                                : 'Dashboard'}
                                        </Link>
                                    </DropdownMenuItem>
                                    <DropdownMenuItem asChild>
                                        <Link href={ordersRoutes.index()}>
                                            <Package className="size-4" />
                                            My Orders
                                        </Link>
                                    </DropdownMenuItem>
                                    {auth.user.is_admin && (
                                        <DropdownMenuItem asChild>
                                            <Link
                                                href={adminRoutes.products.index()}
                                            >
                                                <ShoppingBag className="size-4" />
                                                Manage Catalog
                                            </Link>
                                        </DropdownMenuItem>
                                    )}
                                    <DropdownMenuSeparator />
                                    <DropdownMenuItem asChild>
                                        <Link
                                            href={logout()}
                                            method="post"
                                            as="button"
                                            className="w-full"
                                        >
                                            <LogOut className="size-4" />
                                            Log out
                                        </Link>
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        ) : (
                            <div className="flex items-center gap-1.5">
                                <Button variant="ghost" size="sm" asChild>
                                    <Link href={login()}>
                                        <UserIcon className="size-4 sm:hidden" />
                                        <span className="hidden sm:inline">
                                            Log in
                                        </span>
                                    </Link>
                                </Button>
                                <Button
                                    size="sm"
                                    asChild
                                    className="hidden sm:inline-flex"
                                >
                                    <Link href={register()}>Sign up</Link>
                                </Button>
                            </div>
                        )}
                    </div>
                </div>
            </header>

            <main className="flex-1">{children}</main>

            <footer className="border-t bg-muted/30">
                <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-4 lg:px-8">
                    <div className="md:col-span-2">
                        <div className="flex items-center gap-2 font-bold">
                            <span className="flex size-7 items-center justify-center rounded-md bg-primary text-primary-foreground">
                                <ShoppingBag className="size-4" />
                            </span>
                            <span>{name}</span>
                        </div>
                        <p className="mt-3 max-w-md text-sm text-muted-foreground">
                            Curated studio gear, tactile desk essentials, and
                            mindful home objects built with Laravel, Inertia,
                            React 19, TypeScript, Tailwind CSS, and shadcn/ui.
                        </p>
                    </div>

                    <div>
                        <h3 className="text-sm font-semibold">Categories</h3>
                        <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                            {navCategories.map((category) => (
                                <li key={category.id}>
                                    <Link
                                        href={home({
                                            query: { category: category.slug },
                                        })}
                                        className="hover:text-foreground"
                                    >
                                        {category.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-sm font-semibold">Demo Accounts</h3>
                        <ul className="mt-3 space-y-2 text-xs text-muted-foreground">
                            <li>
                                <span className="font-medium text-foreground">
                                    Admin:
                                </span>{' '}
                                admin@sorashop.test
                            </li>
                            <li>
                                <span className="font-medium text-foreground">
                                    Customer:
                                </span>{' '}
                                customer@sorashop.test
                            </li>
                            <li>
                                <span className="font-medium text-foreground">
                                    Password:
                                </span>{' '}
                                password
                            </li>
                            <li>
                                <span className="font-medium text-foreground">
                                    Promo codes:
                                </span>{' '}
                                SORA10, WELCOME15
                            </li>
                        </ul>
                    </div>
                </div>
            </footer>
        </div>
    );
}
