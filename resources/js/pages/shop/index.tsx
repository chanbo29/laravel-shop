import { Head, Link, router } from '@inertiajs/react';
import {
    ArrowRight,
    RotateCcw,
    Search,
    ShieldCheck,
    Sparkles,
    Tag,
    Truck,
    X,
} from 'lucide-react';
import { useState } from 'react';
import { ProductCard } from '@/components/shop/product-card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { home } from '@/routes';
import productsRoutes from '@/routes/products';
import type { Category, Product } from '@/types';

type ShopIndexProps = {
    products: Product[];
    featuredProducts: Product[];
    categories: Category[];
    filters: {
        search: string;
        category: string;
        sort: string;
        sale: boolean;
    };
};

export default function ShopIndex({
    products,
    featuredProducts,
    categories,
    filters,
}: ShopIndexProps) {
    const [search, setSearch] = useState(filters.search);

    const hasActiveFilters =
        filters.search !== '' ||
        filters.category !== '' ||
        filters.sale ||
        filters.sort !== 'featured';

    const applyFilters = (next: Partial<ShopIndexProps['filters']>) => {
        const merged = { ...filters, ...next };
        const query: Record<string, string | number> = {};

        if (merged.search.trim()) {
            query.search = merged.search.trim();
        }
        if (merged.category) {
            query.category = merged.category;
        }
        if (merged.sort && merged.sort !== 'featured') {
            query.sort = merged.sort;
        }
        if (merged.sale) {
            query.sale = 1;
        }

        router.get(home().url, query, {
            preserveState: true,
            preserveScroll: true,
        });
    };

    const handleSearchSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        applyFilters({ search });
    };

    const resetFilters = () => {
        setSearch('');
        router.get(home().url, {}, { preserveState: true });
    };

    return (
        <>
            <Head title="Curated Goods & Everyday Studio Gear" />

            {/* Hero section (shown when browsing default view) */}
            {!hasActiveFilters && (
                <section className="border-b bg-gradient-to-b from-muted/50 via-background to-background">
                    <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-16">
                        <div className="space-y-6 lg:col-span-6">
                            <Badge variant="secondary" className="gap-1.5 px-3 py-1">
                                <Sparkles className="size-3.5 text-amber-500" />
                                Winter Studio Collection 2026
                            </Badge>
                            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
                                Thoughtful essentials for your desk, carry, and
                                daily ritual.
                            </h1>
                            <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                                Discover precision audio, tactile mechanical
                                keyboards, minimalist carry goods, and pour-over
                                coffee tools crafted to last.
                            </p>
                            <div className="flex flex-wrap items-center gap-3">
                                <Button size="lg" asChild>
                                    <a href="#catalog">
                                        Shop Collection
                                        <ArrowRight className="size-4" />
                                    </a>
                                </Button>
                                <Button
                                    size="lg"
                                    variant="outline"
                                    onClick={() => applyFilters({ sale: true })}
                                    className="cursor-pointer"
                                >
                                    <Tag className="size-4" />
                                    View Sale Deals
                                </Button>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4 lg:col-span-6">
                            {featuredProducts.slice(0, 4).map((item) => (
                                <Link
                                    key={item.id}
                                    href={productsRoutes.show(item.slug)}
                                    className="group relative overflow-hidden rounded-xl border bg-card p-3 shadow-xs transition-all hover:-translate-y-0.5 hover:shadow-md"
                                >
                                    <div className="aspect-square overflow-hidden rounded-lg bg-muted/40">
                                        <img
                                            src={item.image_url}
                                            alt={item.name}
                                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                        />
                                    </div>
                                    <div className="mt-2.5 flex items-center justify-between gap-2">
                                        <span className="truncate text-xs font-semibold">
                                            {item.name}
                                        </span>
                                        <span className="shrink-0 text-xs font-bold text-primary">
                                            $
                                            {(item.price_cents / 100).toFixed(
                                                0,
                                            )}
                                        </span>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* Catalog Section */}
            <section
                id="catalog"
                className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8"
            >
                <div className="flex flex-col gap-6">
                    <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
                        <div>
                            <h2 className="text-2xl font-bold tracking-tight">
                                {filters.category
                                    ? (categories.find(
                                          (c) => c.slug === filters.category,
                                      )?.name ?? 'Catalog')
                                    : filters.sale
                                      ? 'Limited Time Deals'
                                      : 'All Products'}
                            </h2>
                            <p className="text-sm text-muted-foreground">
                                Showing {products.length}{' '}
                                {products.length === 1 ? 'item' : 'items'}
                            </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-3">
                            <form
                                onSubmit={handleSearchSubmit}
                                className="relative w-full sm:w-64"
                            >
                                <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                                <Input
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    placeholder="Search name or SKU..."
                                    className="pl-9"
                                />
                            </form>

                            <Button
                                type="button"
                                variant={filters.sale ? 'default' : 'outline'}
                                size="sm"
                                onClick={() =>
                                    applyFilters({ sale: !filters.sale })
                                }
                                className="h-9 cursor-pointer"
                            >
                                <Tag className="size-3.5" />
                                On Sale
                            </Button>

                            <Select
                                value={filters.sort}
                                onValueChange={(val) =>
                                    applyFilters({ sort: val })
                                }
                            >
                                <SelectTrigger className="w-44">
                                    <SelectValue placeholder="Sort by" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="featured">
                                        Featured
                                    </SelectItem>
                                    <SelectItem value="price_asc">
                                        Price: Low to High
                                    </SelectItem>
                                    <SelectItem value="price_desc">
                                        Price: High to Low
                                    </SelectItem>
                                    <SelectItem value="rating">
                                        Top Rated
                                    </SelectItem>
                                    <SelectItem value="newest">
                                        Newest Arrivals
                                    </SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>

                    {/* Category Filter Pills */}
                    <div className="flex flex-wrap items-center gap-2">
                        <Button
                            type="button"
                            size="sm"
                            variant={
                                filters.category === '' ? 'default' : 'outline'
                            }
                            onClick={() => applyFilters({ category: '' })}
                            className="cursor-pointer rounded-full"
                        >
                            All Categories
                        </Button>
                        {categories.map((category) => (
                            <Button
                                key={category.id}
                                type="button"
                                size="sm"
                                variant={
                                    filters.category === category.slug
                                        ? 'default'
                                        : 'outline'
                                }
                                onClick={() =>
                                    applyFilters({ category: category.slug })
                                }
                                className="cursor-pointer rounded-full"
                            >
                                {category.name}
                                {typeof category.products_count === 'number' && (
                                    <span className="ml-1 text-xs opacity-70">
                                        ({category.products_count})
                                    </span>
                                )}
                            </Button>
                        ))}

                        {hasActiveFilters && (
                            <Button
                                type="button"
                                size="sm"
                                variant="ghost"
                                onClick={resetFilters}
                                className="cursor-pointer text-muted-foreground"
                            >
                                <X className="size-3.5" />
                                Clear filters
                            </Button>
                        )}
                    </div>

                    {/* Product Grid */}
                    {products.length === 0 ? (
                        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed py-16 text-center">
                            <p className="text-lg font-semibold">
                                No matching products found
                            </p>
                            <p className="mt-1 text-sm text-muted-foreground">
                                Try adjusting your search term or clearing
                                active filters.
                            </p>
                            <Button
                                variant="outline"
                                onClick={resetFilters}
                                className="mt-4 cursor-pointer"
                            >
                                Reset All Filters
                            </Button>
                        </div>
                    ) : (
                        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                            {products.map((product) => (
                                <ProductCard
                                    key={product.id}
                                    product={product}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* Value Propositions */}
            <section className="border-t bg-muted/20">
                <div className="mx-auto grid max-w-7xl gap-6 px-4 py-12 sm:grid-cols-3 sm:px-6 lg:px-8">
                    <div className="flex items-start gap-4 rounded-xl border bg-card p-5">
                        <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                            <Truck className="size-5" />
                        </div>
                        <div>
                            <h3 className="font-semibold">
                                Free Express Shipping
                            </h3>
                            <p className="mt-1 text-sm text-muted-foreground">
                                Complimentary tracked delivery on all orders
                                over $100.
                            </p>
                        </div>
                    </div>
                    <div className="flex items-start gap-4 rounded-xl border bg-card p-5">
                        <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                            <RotateCcw className="size-5" />
                        </div>
                        <div>
                            <h3 className="font-semibold">30-Day Returns</h3>
                            <p className="mt-1 text-sm text-muted-foreground">
                                Easy, no-questions-asked returns and instant
                                exchanges.
                            </p>
                        </div>
                    </div>
                    <div className="flex items-start gap-4 rounded-xl border bg-card p-5">
                        <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                            <ShieldCheck className="size-5" />
                        </div>
                        <div>
                            <h3 className="font-semibold">
                                2-Year Studio Warranty
                            </h3>
                            <p className="mt-1 text-sm text-muted-foreground">
                                Every item is backed by our direct hardware
                                replacement guarantee.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
