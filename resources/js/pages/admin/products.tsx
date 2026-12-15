import { Head, router, useForm } from '@inertiajs/react';
import { Pencil, Plus, Search, Trash2 } from 'lucide-react';
import { useState } from 'react';
import InputError from '@/components/input-error';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { formatMoney } from '@/lib/format';
import adminRoutes from '@/routes/admin';
import type { Category, Product } from '@/types';

const PRESET_IMAGES = [
    
    { label: 'Studio Headphones', url: '/images/products/headphones.svg' },
    { label: 'Mechanical Keyboard', url: '/images/products/keyboard.svg' },
    { label: 'Smart Watch', url: '/images/products/smartwatch.svg' },
    { label: 'Desk Speaker', url: '/images/products/speaker.svg' },
    { label: 'Desk Lamp', url: '/images/products/lamp.svg' },
    { label: 'Wireless Mouse', url: '/images/products/mouse.svg' },
    { label: 'Laptop Stand', url: '/images/products/stand.svg' },
    { label: 'Leather Backpack', url: '/images/products/backpack.svg' },
    { label: 'Canvas Tote', url: '/images/products/tote.svg' },
    { label: 'Sunglasses', url: '/images/products/sunglasses.svg' },
    { label: 'Pour-Over Kettle', url: '/images/products/kettle.svg' },
    { label: 'Ceramic Mug', url: '/images/products/mug.svg' },
];

export default function AdminProducts({
    products,
    categories,
    filters,
}: {
    products: Product[];
    categories: Category[];
    filters: { search: string };
}) {
    const [search, setSearch] = useState(filters.search);
    const [dialogOpen, setDialogOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState<Product | null>(null);

    const form = useForm({
        category_id: String(categories[0]?.id ?? ''),
        name: '',
        sku: '',
        description: '',
        price: '',
        compare_at_price: '',
        stock: '20',
        image_url: PRESET_IMAGES[0].url,
        badge: '',
        is_featured: false,
        is_active: true,
    });

    const openCreate = () => {
        setEditingProduct(null);
        form.clearErrors();
        form.setData({
            category_id: String(categories[0]?.id ?? ''),
            name: '',
            sku: '',
            description: '',
            price: '',
            compare_at_price: '',
            stock: '20',
            image_url: PRESET_IMAGES[0].url,
            badge: '',
            is_featured: false,
            is_active: true,
        });
        setDialogOpen(true);
    };

    const openEdit = (product: Product) => {
        setEditingProduct(product);
        form.clearErrors();
        form.setData({
            category_id: String(product.category_id),
            name: product.name,
            sku: product.sku,
            description: product.description,
            price: (product.price_cents / 100).toFixed(2),
            compare_at_price: product.compare_at_price_cents
                ? (product.compare_at_price_cents / 100).toFixed(2)
                : '',
            stock: String(product.stock),
            image_url: product.image_url,
            badge: product.badge ?? '',
            is_featured: product.is_featured,
            is_active: product.is_active,
        });
        setDialogOpen(true);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (editingProduct) {
            form.put(adminRoutes.products.update(editingProduct.id).url, {
                preserveScroll: true,
                onSuccess: () => setDialogOpen(false),
            });
        } else {
            form.post(adminRoutes.products.store().url, {
                preserveScroll: true,
                onSuccess: () => setDialogOpen(false),
            });
        }
    };

    const handleDelete = (product: Product) => {
        if (!window.confirm(`Delete "${product.name}"?`)) {
            return;
        }
        router.delete(adminRoutes.products.destroy(product.id).url, {
            preserveScroll: true,
        });
    };

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        router.get(
            adminRoutes.products.index().url,
            search.trim() ? { search: search.trim() } : {},
            { preserveState: true },
        );
    };

    return (
        <>
            <Head title="Manage Products" />

            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">
                            Products Catalog
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Create, update pricing, and manage inventory stock.
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                        <form onSubmit={handleSearch} className="relative w-64">
                            <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                            <Input
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search products or SKU..."
                                className="pl-9"
                            />
                        </form>
                        <Button
                            type="button"
                            onClick={openCreate}
                            className="cursor-pointer"
                        >
                            <Plus className="size-4" />
                            Add Product
                        </Button>
                    </div>
                </div>

                <Card className="overflow-hidden py-0">
                    <CardContent className="p-0">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm">
                                <thead className="border-b bg-muted/40 text-xs uppercase text-muted-foreground">
                                    <tr>
                                        <th className="px-4 py-3 font-medium">
                                            Product
                                        </th>
                                        <th className="px-4 py-3 font-medium">
                                            Category
                                        </th>
                                        <th className="px-4 py-3 font-medium">
                                            Price
                                        </th>
                                        <th className="px-4 py-3 font-medium">
                                            Stock
                                        </th>
                                        <th className="px-4 py-3 font-medium">
                                            Status
                                        </th>
                                        <th className="px-4 py-3 text-right font-medium">
                                            Actions
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y">
                                    {products.map((product) => (
                                        <tr
                                            key={product.id}
                                            className="hover:bg-muted/20"
                                        >
                                            <td className="px-4 py-3">
                                                <div className="flex items-center gap-3">
                                                    <img
                                                        src={product.image_url}
                                                        alt={product.name}
                                                        className="size-11 rounded-md border bg-muted object-cover"
                                                    />
                                                    <div>
                                                        <div className="font-medium">
                                                            {product.name}
                                                        </div>
                                                        <div className="font-mono text-xs text-muted-foreground">
                                                            {product.sku}
                                                        </div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-4 py-3 text-muted-foreground">
                                                {product.category?.name}
                                            </td>
                                            <td className="px-4 py-3 font-semibold">
                                                {formatMoney(
                                                    product.price_cents,
                                                )}
                                                {product.compare_at_price_cents && (
                                                    <span className="ml-1.5 text-xs font-normal text-muted-foreground line-through">
                                                        {formatMoney(
                                                            product.compare_at_price_cents,
                                                        )}
                                                    </span>
                                                )}
                                            </td>
                                            <td className="px-4 py-3">
                                                <Badge
                                                    variant={
                                                        product.stock <= 10
                                                            ? 'destructive'
                                                            : 'secondary'
                                                    }
                                                >
                                                    {product.stock}
                                                </Badge>
                                            </td>
                                            <td className="px-4 py-3">
                                                <div className="flex flex-wrap gap-1">
                                                    <Badge
                                                        variant={
                                                            product.is_active
                                                                ? 'default'
                                                                : 'outline'
                                                        }
                                                    >
                                                        {product.is_active
                                                            ? 'Active'
                                                            : 'Hidden'}
                                                    </Badge>
                                                    {product.is_featured && (
                                                        <Badge variant="secondary">
                                                            Featured
                                                        </Badge>
                                                    )}
                                                </div>
                                            </td>
                                            <td className="px-4 py-3 text-right">
                                                <div className="inline-flex items-center gap-1">
                                                    <Button
                                                        type="button"
                                                        variant="ghost"
                                                        size="icon"
                                                        onClick={() =>
                                                            openEdit(product)
                                                        }
                                                        className="cursor-pointer"
                                                        aria-label={`Edit ${product.name}`}
                                                    >
                                                        <Pencil className="size-4" />
                                                    </Button>
                                                    <Button
                                                        type="button"
                                                        variant="ghost"
                                                        size="icon"
                                                        onClick={() =>
                                                            handleDelete(
                                                                product,
                                                            )
                                                        }
                                                        className="cursor-pointer text-muted-foreground hover:text-destructive"
                                                        aria-label={`Delete ${product.name}`}
                                                    >
                                                        <Trash2 className="size-4" />
                                                    </Button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </CardContent>
                </Card>
            </div>

            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-xl">
                    <DialogHeader>
                        <DialogTitle>
                            {editingProduct
                                ? 'Edit Product'
                                : 'Add New Product'}
                        </DialogTitle>
                        <DialogDescription>
                            Update product details, pricing, and inventory
                            visibility.
                        </DialogDescription>
                    </DialogHeader>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid gap-4 sm:grid-cols-2">
                            <div className="space-y-1.5 sm:col-span-2">
                                <Label htmlFor="name">Product Name</Label>
                                <Input
                                    id="name"
                                    value={form.data.name}
                                    onChange={(e) =>
                                        form.setData('name', e.target.value)
                                    }
                                    required
                                />
                                <InputError message={form.errors.name} />
                            </div>

                            <div className="space-y-1.5">
                                <Label htmlFor="category_id">Category</Label>
                                <Select
                                    value={form.data.category_id}
                                    onValueChange={(v) =>
                                        form.setData('category_id', v)
                                    }
                                >
                                    <SelectTrigger id="category_id">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {categories.map((cat) => (
                                            <SelectItem
                                                key={cat.id}
                                                value={String(cat.id)}
                                            >
                                                {cat.name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                <InputError message={form.errors.category_id} />
                            </div>

                            <div className="space-y-1.5">
                                <Label htmlFor="sku">SKU</Label>
                                <Input
                                    id="sku"
                                    value={form.data.sku}
                                    onChange={(e) =>
                                        form.setData('sku', e.target.value)
                                    }
                                    placeholder="SR-AUD-099"
                                    required
                                />
                                <InputError message={form.errors.sku} />
                            </div>

                            <div className="space-y-1.5">
                                <Label htmlFor="price">Price ($)</Label>
                                <Input
                                    id="price"
                                    type="number"
                                    step="0.01"
                                    min="0.50"
                                    value={form.data.price}
                                    onChange={(e) =>
                                        form.setData('price', e.target.value)
                                    }
                                    required
                                />
                                <InputError message={form.errors.price} />
                            </div>

                            <div className="space-y-1.5">
                                <Label htmlFor="compare_at_price">
                                    Compare-at Price ($)
                                </Label>
                                <Input
                                    id="compare_at_price"
                                    type="number"
                                    step="0.01"
                                    min="0.50"
                                    value={form.data.compare_at_price}
                                    onChange={(e) =>
                                        form.setData(
                                            'compare_at_price',
                                            e.target.value,
                                        )
                                    }
                                    placeholder="Optional original price"
                                />
                                <InputError
                                    message={form.errors.compare_at_price}
                                />
                            </div>

                            <div className="space-y-1.5">
                                <Label htmlFor="stock">Stock Quantity</Label>
                                <Input
                                    id="stock"
                                    type="number"
                                    min="0"
                                    value={form.data.stock}
                                    onChange={(e) =>
                                        form.setData('stock', e.target.value)
                                    }
                                    required
                                />
                                <InputError message={form.errors.stock} />
                            </div>

                            <div className="space-y-1.5">
                                <Label htmlFor="badge">Badge</Label>
                                <Input
                                    id="badge"
                                    value={form.data.badge}
                                    onChange={(e) =>
                                        form.setData('badge', e.target.value)
                                    }
                                    placeholder="New, Best Seller, Sale..."
                                />
                                <InputError message={form.errors.badge} />
                            </div>

                            <div className="space-y-1.5 sm:col-span-2">
                                <Label htmlFor="image_url">
                                    Product Illustration
                                </Label>
                                <Select
                                    value={form.data.image_url}
                                    onValueChange={(v) =>
                                        form.setData('image_url', v)
                                    }
                                >
                                    <SelectTrigger id="image_url">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {PRESET_IMAGES.map((img) => (
                                            <SelectItem
                                                key={img.url}
                                                value={img.url}
                                            >
                                                {img.label}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                <InputError message={form.errors.image_url} />
                            </div>

                            <div className="space-y-1.5 sm:col-span-2">
                                <Label htmlFor="description">Description</Label>
                                <Textarea
                                    id="description"
                                    value={form.data.description}
                                    onChange={(e) =>
                                        form.setData(
                                            'description',
                                            e.target.value,
                                        )
                                    }
                                    required
                                />
                                <InputError message={form.errors.description} />
                            </div>

                            <div className="flex items-center gap-2">
                                <Checkbox
                                    id="is_featured"
                                    checked={form.data.is_featured}
                                    onCheckedChange={(checked) =>
                                        form.setData(
                                            'is_featured',
                                            Boolean(checked),
                                        )
                                    }
                                />
                                <Label htmlFor="is_featured">
                                    Featured on storefront hero
                                </Label>
                            </div>

                            <div className="flex items-center gap-2">
                                <Checkbox
                                    id="is_active"
                                    checked={form.data.is_active}
                                    onCheckedChange={(checked) =>
                                        form.setData(
                                            'is_active',
                                            Boolean(checked),
                                        )
                                    }
                                />
                                <Label htmlFor="is_active">
                                    Active in catalog
                                </Label>
                            </div>
                        </div>

                        <DialogFooter>
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => setDialogOpen(false)}
                            >
                                Cancel
                            </Button>
                            <Button type="submit" disabled={form.processing}>
                                {form.processing
                                    ? 'Saving...'
                                    : editingProduct
                                      ? 'Save Changes'
                                      : 'Create Product'}
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>
        </>
    );
}

AdminProducts.layout = {
    breadcrumbs: [
        {
            title: 'Manage Products',
            href: adminRoutes.products.index(),
        },
    ],
};
