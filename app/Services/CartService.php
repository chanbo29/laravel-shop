<?php

namespace App\Services;

use App\Models\Product;
use Illuminate\Support\Facades\Session;

class CartService
{
    private const CART_KEY = 'shop_cart';

    private const COUPON_KEY = 'shop_coupon';

    private const FREE_SHIPPING_THRESHOLD_CENTS = 10000;

    private const SHIPPING_FEE_CENTS = 699;

    /**
     * Valid promotional coupon codes mapped to discount percentage.
     *
     * @var array<string, int>
     */
    private const COUPONS = [
        'SORA10' => 10,
        'WELCOME15' => 15,
    ];

    /**
     * @return array<int, int>
     */
    public function raw(): array
    {
        /** @var array<int, int> $cart */
        $cart = Session::get(self::CART_KEY, []);

        return $cart;
    }

    public function add(Product $product, int $quantity = 1): void
    {
        $cart = $this->raw();
        $current = $cart[$product->id] ?? 0;
        $next = min($product->stock, max(1, $current + $quantity));

        if ($next > 0) {
            $cart[$product->id] = $next;
            Session::put(self::CART_KEY, $cart);
        }
    }

    public function update(Product $product, int $quantity): void
    {
        $cart = $this->raw();

        if ($quantity <= 0) {
            unset($cart[$product->id]);
        } else {
            $cart[$product->id] = min($product->stock, $quantity);
        }

        Session::put(self::CART_KEY, $cart);
    }

    public function remove(int $productId): void
    {
        $cart = $this->raw();
        unset($cart[$productId]);
        Session::put(self::CART_KEY, $cart);
    }

    public function applyCoupon(string $code): bool
    {
        $normalized = strtoupper(trim($code));

        if (! array_key_exists($normalized, self::COUPONS)) {
            return false;
        }

        Session::put(self::COUPON_KEY, $normalized);

        return true;
    }

    public function clearCoupon(): void
    {
        Session::forget(self::COUPON_KEY);
    }

    public function clear(): void
    {
        Session::forget([self::CART_KEY, self::COUPON_KEY]);
    }

    /**
     * @return array{
     *     items: list<array{
     *         product_id: int,
     *         name: string,
     *         slug: string,
     *         sku: string,
     *         category_name: string,
     *         image_url: string,
     *         unit_price_cents: int,
     *         compare_at_price_cents: int|null,
     *         stock: int,
     *         quantity: int,
     *         line_total_cents: int,
     *     }>,
     *     count: int,
     *     subtotal_cents: int,
     *     discount_cents: int,
     *     coupon_code: string|null,
     *     shipping_cents: int,
     *     total_cents: int,
     *     free_shipping_threshold_cents: int,
     * }
     */
    public function getSummary(): array
    {
        $raw = $this->raw();

        if ($raw === []) {
            return [
                'items' => [],
                'count' => 0,
                'subtotal_cents' => 0,
                'discount_cents' => 0,
                'coupon_code' => Session::get(self::COUPON_KEY),
                'shipping_cents' => 0,
                'total_cents' => 0,
                'free_shipping_threshold_cents' => self::FREE_SHIPPING_THRESHOLD_CENTS,
            ];
        }

        $products = Product::query()
            ->with('category')
            ->whereIn('id', array_keys($raw))
            ->where('is_active', true)
            ->get()
            ->keyBy('id');

        $items = [];
        $count = 0;
        $subtotalCents = 0;
        $cleaned = [];

        foreach ($raw as $productId => $qty) {
            $product = $products->get((int) $productId);
            if (! $product || $product->stock <= 0) {
                continue;
            }

            $quantity = min((int) $qty, $product->stock);
            if ($quantity <= 0) {
                continue;
            }

            $cleaned[$product->id] = $quantity;
            $lineTotal = $product->price_cents * $quantity;
            $subtotalCents += $lineTotal;
            $count += $quantity;

            $items[] = [
                'product_id' => $product->id,
                'name' => $product->name,
                'slug' => $product->slug,
                'sku' => $product->sku,
                'category_name' => $product->category?->name ?? 'Shop',
                'image_url' => $product->image_url,
                'unit_price_cents' => $product->price_cents,
                'compare_at_price_cents' => $product->compare_at_price_cents,
                'stock' => $product->stock,
                'quantity' => $quantity,
                'line_total_cents' => $lineTotal,
            ];
        }

        if ($cleaned !== $raw) {
            Session::put(self::CART_KEY, $cleaned);
        }

        /** @var string|null $couponCode */
        $couponCode = Session::get(self::COUPON_KEY);
        $discountPercent = $couponCode !== null ? (self::COUPONS[$couponCode] ?? 0) : 0;
        $discountCents = (int) round($subtotalCents * ($discountPercent / 100));
        $afterDiscount = max(0, $subtotalCents - $discountCents);

        $shippingCents = $afterDiscount === 0 || $afterDiscount >= self::FREE_SHIPPING_THRESHOLD_CENTS
            ? 0
            : self::SHIPPING_FEE_CENTS;

        return [
            'items' => $items,
            'count' => $count,
            'subtotal_cents' => $subtotalCents,
            'discount_cents' => $discountCents,
            'coupon_code' => $discountPercent > 0 ? $couponCode : null,
            'shipping_cents' => $shippingCents,
            'total_cents' => $afterDiscount + $shippingCents,
            'free_shipping_threshold_cents' => self::FREE_SHIPPING_THRESHOLD_CENTS,
        ];
    }
}
