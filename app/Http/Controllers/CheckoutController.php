<?php

namespace App\Http\Controllers;

use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
use App\Services\CartService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class CheckoutController extends Controller
{
    public function __construct(private readonly CartService $cartService) {}

    public function index(): Response|RedirectResponse
    {
        $summary = $this->cartService->getSummary();

        if ($summary['items'] === []) {
            return redirect()->route('cart.index')
                ->with('error', 'Your cart is empty. Add items before checking out.');
        }

        return Inertia::render('checkout/index');
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'customer_name' => ['required', 'string', 'max:120'],
            'customer_email' => ['required', 'email', 'max:160'],
            'customer_phone' => ['required', 'string', 'max:40'],
            'shipping_address' => ['required', 'string', 'max:255'],
            'shipping_city' => ['required', 'string', 'max:100'],
            'shipping_postal_code' => ['required', 'string', 'max:30'],
            'shipping_country' => ['required', 'string', 'max:80'],
            'payment_method' => ['required', 'in:card,aba_khqr,cod'],
            'notes' => ['nullable', 'string', 'max:500'],
        ]);

        $summary = $this->cartService->getSummary();

        if ($summary['items'] === []) {
            return redirect()->route('cart.index')
                ->with('error', 'Your cart is empty.');
        }

        $order = DB::transaction(function () use ($request, $validated, $summary): Order {
            $subtotalCents = 0;
            $lineItems = [];

            foreach ($summary['items'] as $item) {
                /** @var Product $product */
                $product = Product::query()
                    ->lockForUpdate()
                    ->findOrFail($item['product_id']);

                if ($product->stock < $item['quantity']) {
                    abort(422, "Insufficient stock for {$product->name}.");
                }

                $product->decrement('stock', $item['quantity']);

                $lineTotal = $product->price_cents * $item['quantity'];
                $subtotalCents += $lineTotal;

                $lineItems[] = [
                    'product_id' => $product->id,
                    'product_name' => $product->name,
                    'product_image' => $product->image_url,
                    'unit_price_cents' => $product->price_cents,
                    'quantity' => $item['quantity'],
                    'line_total_cents' => $lineTotal,
                ];
            }

            $discountCents = min($summary['discount_cents'], $subtotalCents);
            $afterDiscount = $subtotalCents - $discountCents;
            $shippingCents = $afterDiscount >= $summary['free_shipping_threshold_cents'] ? 0 : 699;
            $totalCents = $afterDiscount + $shippingCents;

            $order = Order::query()->create([
                'order_number' => 'ORD-'.now()->format('Y').'-'.strtoupper(Str::random(6)),
                'user_id' => $request->user()?->id,
                'customer_name' => $validated['customer_name'],
                'customer_email' => $validated['customer_email'],
                'customer_phone' => $validated['customer_phone'],
                'shipping_address' => $validated['shipping_address'],
                'shipping_city' => $validated['shipping_city'],
                'shipping_postal_code' => $validated['shipping_postal_code'],
                'shipping_country' => $validated['shipping_country'],
                'payment_method' => $validated['payment_method'],
                'status' => 'pending',
                'subtotal_cents' => $subtotalCents,
                'shipping_cents' => $shippingCents,
                'discount_cents' => $discountCents,
                'total_cents' => $totalCents,
                'notes' => $validated['notes'] ?? null,
            ]);

            foreach ($lineItems as $itemData) {
                OrderItem::query()->create([
                    'order_id' => $order->id,
                    ...$itemData,
                ]);
            }

            return $order;
        });

        $recentOrders = $request->session()->get('recent_orders', []);
        $recentOrders[] = $order->id;
        $request->session()->put('recent_orders', $recentOrders);

        $this->cartService->clear();

        return redirect()->route('orders.show', $order)
            ->with('success', "Order {$order->order_number} placed successfully!");
    }
}
