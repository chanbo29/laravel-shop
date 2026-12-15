<?php

namespace App\Http\Controllers;

use App\Models\Product;
use App\Services\CartService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class CartController extends Controller
{
    public function __construct(private readonly CartService $cartService) {}

    public function index(): Response
    {
        return Inertia::render('cart/index');
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'product_id' => ['required', 'integer', 'exists:products,id'],
            'quantity' => ['nullable', 'integer', 'min:1', 'max:99'],
        ]);

        $product = Product::query()
            ->where('is_active', true)
            ->findOrFail($validated['product_id']);

        if ($product->stock <= 0) {
            return back()->with('error', "{$product->name} is currently out of stock.");
        }

        $this->cartService->add($product, (int) ($validated['quantity'] ?? 1));

        return back()->with('success', "Added {$product->name} to your cart.");
    }

    public function update(Request $request, Product $product): RedirectResponse
    {
        $validated = $request->validate([
            'quantity' => ['required', 'integer', 'min:0', 'max:99'],
        ]);

        $this->cartService->update($product, (int) $validated['quantity']);

        return back()->with('success', 'Cart updated.');
    }

    public function destroy(Product $product): RedirectResponse
    {
        $this->cartService->remove($product->id);

        return back()->with('success', "Removed {$product->name} from cart.");
    }

    public function applyCoupon(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'code' => ['required', 'string', 'max:32'],
        ]);

        if (! $this->cartService->applyCoupon($validated['code'])) {
            return back()->withErrors([
                'code' => 'Invalid promo code. Try SORA10 or WELCOME15.',
            ]);
        }

        return back()->with('success', 'Promo code applied!');
    }

    public function removeCoupon(): RedirectResponse
    {
        $this->cartService->clearCoupon();

        return back()->with('success', 'Promo code removed.');
    }
}
