<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Product;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class AdminProductController extends Controller
{
    public function index(Request $request): Response
    {
        $search = trim((string) $request->string('search'));

        $products = Product::query()
            ->with('category')
            ->when($search !== '', fn ($q) => $q->where('name', 'like', "%{$search}%")->orWhere('sku', 'like', "%{$search}%"))
            ->latest()
            ->get();

        $categories = Category::query()->orderBy('sort_order')->get();

        return Inertia::render('admin/products', [
            'products' => $products,
            'categories' => $categories,
            'filters' => [
                'search' => $search,
            ],
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'category_id' => ['required', 'integer', 'exists:categories,id'],
            'name' => ['required', 'string', 'max:160'],
            'sku' => ['required', 'string', 'max:60', 'unique:products,sku'],
            'description' => ['required', 'string', 'max:2000'],
            'price' => ['required', 'numeric', 'min:0.5'],
            'compare_at_price' => ['nullable', 'numeric', 'min:0.5'],
            'stock' => ['required', 'integer', 'min:0'],
            'image_url' => ['required', 'string', 'max:255'],
            'badge' => ['nullable', 'string', 'max:40'],
            'is_featured' => ['boolean'],
            'is_active' => ['boolean'],
        ]);

        $baseSlug = Str::slug($validated['name']);
        $slug = $baseSlug;
        $suffix = 1;
        while (Product::query()->where('slug', $slug)->exists()) {
            $slug = "{$baseSlug}-{$suffix}";
            $suffix++;
        }

        $priceCents = (int) round(((float) $validated['price']) * 100);
        $compareAtCents = isset($validated['compare_at_price']) && $validated['compare_at_price'] !== ''
            ? (int) round(((float) $validated['compare_at_price']) * 100)
            : null;

        Product::query()->create([
            'category_id' => $validated['category_id'],
            'name' => $validated['name'],
            'slug' => $slug,
            'sku' => strtoupper($validated['sku']),
            'description' => $validated['description'],
            'price_cents' => $priceCents,
            'compare_at_price_cents' => $compareAtCents && $compareAtCents > $priceCents ? $compareAtCents : null,
            'stock' => $validated['stock'],
            'image_url' => $validated['image_url'],
            'gallery' => [$validated['image_url']],
            'badge' => ($validated['badge'] ?? '') !== '' ? $validated['badge'] : null,
            'is_featured' => (bool) ($validated['is_featured'] ?? false),
            'is_active' => (bool) ($validated['is_active'] ?? true),
        ]);

        return back()->with('success', 'Product created successfully.');
    }

    public function update(Request $request, Product $product): RedirectResponse
    {
        $validated = $request->validate([
            'category_id' => ['required', 'integer', 'exists:categories,id'],
            'name' => ['required', 'string', 'max:160'],
            'sku' => ['required', 'string', 'max:60', Rule::unique('products', 'sku')->ignore($product->id)],
            'description' => ['required', 'string', 'max:2000'],
            'price' => ['required', 'numeric', 'min:0.5'],
            'compare_at_price' => ['nullable', 'numeric', 'min:0.5'],
            'stock' => ['required', 'integer', 'min:0'],
            'image_url' => ['required', 'string', 'max:255'],
            'badge' => ['nullable', 'string', 'max:40'],
            'is_featured' => ['boolean'],
            'is_active' => ['boolean'],
        ]);

        $priceCents = (int) round(((float) $validated['price']) * 100);
        $compareAtCents = isset($validated['compare_at_price']) && $validated['compare_at_price'] !== ''
            ? (int) round(((float) $validated['compare_at_price']) * 100)
            : null;

        $product->update([
            'category_id' => $validated['category_id'],
            'name' => $validated['name'],
            'sku' => strtoupper($validated['sku']),
            'description' => $validated['description'],
            'price_cents' => $priceCents,
            'compare_at_price_cents' => $compareAtCents && $compareAtCents > $priceCents ? $compareAtCents : null,
            'stock' => $validated['stock'],
            'image_url' => $validated['image_url'],
            'gallery' => [$validated['image_url']],
            'badge' => ($validated['badge'] ?? '') !== '' ? $validated['badge'] : null,
            'is_featured' => (bool) ($validated['is_featured'] ?? false),
            'is_active' => (bool) ($validated['is_active'] ?? true),
        ]);

        return back()->with('success', 'Product updated successfully.');
    }

    public function destroy(Product $product): RedirectResponse
    {
        $product->delete();

        return back()->with('success', 'Product deleted.');
    }
}
