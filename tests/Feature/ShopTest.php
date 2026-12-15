<?php

namespace Tests\Feature;

use App\Models\Category;
use App\Models\Order;
use App\Models\Product;
use App\Models\User;
use Database\Seeders\ShopSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ShopTest extends TestCase
{
    use RefreshDatabase;

    public function test_storefront_renders_seeded_products_and_supports_filtering(): void
    {
        $this->seed(ShopSeeder::class);

        $this->get(route('home'))
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('shop/index')
                ->has('products', 12)
                ->has('categories', 4),
            );

        $this->get(route('home', ['category' => 'home-coffee']))
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('shop/index')
                ->has('products', 2),
            );

        $this->get(route('home', ['search' => 'Keyboard']))
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('shop/index')
                ->has('products', 1),
            );
    }

    public function test_product_detail_page_renders(): void
    {
        $this->seed(ShopSeeder::class);
        $product = Product::query()->firstOrFail();

        $this->get(route('products.show', $product))
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('shop/show')
                ->where('product.id', $product->id),
            );
    }

    public function test_cart_add_update_coupon_and_checkout_flow(): void
    {
        $this->seed(ShopSeeder::class);
        $product = Product::query()->where('slug', 'sora-studio-anc-headphones')->firstOrFail();
        $initialStock = $product->stock;

        $this->post(route('cart.store'), [
            'product_id' => $product->id,
            'quantity' => 2,
        ])->assertRedirect();

        $this->post(route('cart.coupon.apply'), ['code' => 'SORA10'])
            ->assertRedirect()
            ->assertSessionHasNoErrors();

        $this->get(route('cart.index'))
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('cart/index')
                ->where('cart.count', 2)
                ->where('cart.coupon_code', 'SORA10'),
            );

        $response = $this->post(route('checkout.store'), [
            'customer_name' => 'Dara Chan',
            'customer_email' => 'dara@example.com',
            'customer_phone' => '+855 12 999 888',
            'shipping_address' => 'Street 63, BKK1',
            'shipping_city' => 'Phnom Penh',
            'shipping_postal_code' => '120102',
            'shipping_country' => 'Cambodia',
            'payment_method' => 'aba_khqr',
        ]);

        $order = Order::query()->where('customer_email', 'dara@example.com')->firstOrFail();
        $response->assertRedirect(route('orders.show', $order));

        $this->assertSame($initialStock - 2, $product->fresh()->stock);
        $this->assertSame((int) round(($product->price_cents * 2) * 0.9), $order->total_cents);

        $this->get(route('orders.show', $order))
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('orders/show')
                ->where('order.order_number', $order->order_number),
            );
    }

    public function test_admin_can_manage_products_and_orders_while_customers_are_blocked(): void
    {
        $this->seed(ShopSeeder::class);

        $customer = User::factory()->create(['is_admin' => false]);
        $admin = User::factory()->create(['is_admin' => true]);
        $category = Category::query()->firstOrFail();

        $this->actingAs($customer)
            ->get(route('admin.products.index'))
            ->assertForbidden();

        $this->actingAs($admin)
            ->post(route('admin.products.store'), [
                'category_id' => $category->id,
                'name' => 'Studio USB-C Hub',
                'sku' => 'SR-HUB-999',
                'description' => 'Compact anodized aluminum hub.',
                'price' => 65.00,
                'stock' => 15,
                'image_url' => '/images/products/stand.svg',
                'is_featured' => true,
                'is_active' => true,
            ])
            ->assertRedirect()
            ->assertSessionHasNoErrors();

        $this->assertDatabaseHas('products', ['sku' => 'SR-HUB-999']);

        $order = Order::query()->firstOrFail();
        $this->actingAs($admin)
            ->patch(route('admin.orders.status', $order), ['status' => 'shipped'])
            ->assertRedirect();

        $this->assertSame('shipped', $order->fresh()->status);
    }
}
