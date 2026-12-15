<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
use App\Models\User;
use Illuminate\Database\Seeder;

class ShopSeeder extends Seeder
{
    public function run(): void
    {
        $admin = User::query()->updateOrCreate(
            ['email' => 'admin@sorashop.test'],
            [
                'name' => 'Store Admin',
                'password' => 'password',
                'is_admin' => true,
                'email_verified_at' => now(),
            ],
        );

        $customer = User::query()->updateOrCreate(
            ['email' => 'customer@sorashop.test'],
            [
                'name' => 'Sokha Lin',
                'password' => 'password',
                'is_admin' => false,
                'email_verified_at' => now(),
            ],
        );

        $categoriesData = [
            [
                'name' => 'Audio & Tech',
                'slug' => 'audio-tech',
                'description' => 'Precision sound, tactile keyboards, and wearable gear.',
                'icon' => 'Headphones',
                'sort_order' => 1,
            ],
            [
                'name' => 'Workspace & Desk',
                'slug' => 'workspace-desk',
                'description' => 'Ergonomic tools and architectural lighting for focused work.',
                'icon' => 'Monitor',
                'sort_order' => 2,
            ],
            [
                'name' => 'Carry & Lifestyle',
                'slug' => 'carry-lifestyle',
                'description' => 'Thoughtfully crafted bags and everyday carry essentials.',
                'icon' => 'ShoppingBag',
                'sort_order' => 3,
            ],
            [
                'name' => 'Home & Coffee',
                'slug' => 'home-coffee',
                'description' => 'Minimalist vessels and brew gear for calm mornings.',
                'icon' => 'Coffee',
                'sort_order' => 4,
            ],
        ];

        $categories = [];
        foreach ($categoriesData as $cat) {
            $categories[$cat['slug']] = Category::query()->updateOrCreate(
                ['slug' => $cat['slug']],
                $cat,
            );
        }

        $productsData = [
            [
                'category' => 'audio-tech',
                'name' => 'Sora Studio ANC Headphones',
                'slug' => 'sora-studio-anc-headphones',
                'sku' => 'SR-AUD-001',
                'description' => 'Over-ear wireless headphones with hybrid active noise cancellation, 45-hour battery life, plush memory-foam earcups, and lossless USB-C audio.',
                'price_cents' => 24900,
                'compare_at_price_cents' => 29900,
                'stock' => 24,
                'image_url' => '/images/products/headphones.svg',
                'badge' => 'Best Seller',
                'rating' => 4.9,
                'reviews_count' => 142,
                'is_featured' => true,
            ],
            [
                'category' => 'audio-tech',
                'name' => 'Kuro 75% Mechanical Keyboard',
                'slug' => 'kuro-75-mechanical-keyboard',
                'sku' => 'SR-KEY-002',
                'description' => 'CNC aluminum gasket-mount mechanical keyboard with hot-swappable tactile switches, PBT keycaps, and tri-mode wireless connectivity.',
                'price_cents' => 16900,
                'compare_at_price_cents' => null,
                'stock' => 18,
                'image_url' => '/images/products/keyboard.svg',
                'badge' => 'New',
                'rating' => 4.85,
                'reviews_count' => 89,
                'is_featured' => true,
            ],
            [
                'category' => 'audio-tech',
                'name' => 'Chrono S2 Smart Watch',
                'slug' => 'chrono-s2-smart-watch',
                'sku' => 'SR-WTC-003',
                'description' => 'Sapphire-glass AMOLED smartwatch with 10-day battery, dual-band GPS, continuous wellness tracking, and anodized titanium case.',
                'price_cents' => 21900,
                'compare_at_price_cents' => 25900,
                'stock' => 15,
                'image_url' => '/images/products/smartwatch.svg',
                'badge' => 'Sale',
                'rating' => 4.75,
                'reviews_count' => 64,
                'is_featured' => false,
            ],
            [
                'category' => 'audio-tech',
                'name' => 'Aura Reference Desk Speaker',
                'slug' => 'aura-reference-desk-speaker',
                'sku' => 'SR-SPK-004',
                'description' => 'Compact studio bookshelf speaker featuring a woven Kevlar woofer, silk-dome tweeter, and warm acoustic walnut damping.',
                'price_cents' => 19500,
                'compare_at_price_cents' => null,
                'stock' => 11,
                'image_url' => '/images/products/speaker.svg',
                'badge' => null,
                'rating' => 4.8,
                'reviews_count' => 47,
                'is_featured' => false,
            ],
            [
                'category' => 'workspace-desk',
                'name' => 'Atelier Architectural Desk Lamp',
                'slug' => 'atelier-architectural-desk-lamp',
                'sku' => 'SR-LMP-005',
                'description' => 'High-CRI 97+ glare-free LED task lamp with stepless dimming, warm-to-cool color tuning, and weighted machined steel base.',
                'price_cents' => 12900,
                'compare_at_price_cents' => 14900,
                'stock' => 30,
                'image_url' => '/images/products/lamp.svg',
                'badge' => 'Best Seller',
                'rating' => 4.92,
                'reviews_count' => 118,
                'is_featured' => true,
            ],
            [
                'category' => 'workspace-desk',
                'name' => 'Velo Precision Wireless Mouse',
                'slug' => 'velo-precision-wireless-mouse',
                'sku' => 'SR-MSE-006',
                'description' => 'Ultra-lightweight 58g sculpted wireless mouse with electromagnetic scroll wheel, optical microswitches, and USB-C fast charging.',
                'price_cents' => 8900,
                'compare_at_price_cents' => null,
                'stock' => 42,
                'image_url' => '/images/products/mouse.svg',
                'badge' => 'New',
                'rating' => 4.78,
                'reviews_count' => 53,
                'is_featured' => false,
            ],
            [
                'category' => 'workspace-desk',
                'name' => 'Elevation Aluminum Laptop Stand',
                'slug' => 'elevation-aluminum-laptop-stand',
                'sku' => 'SR-STD-007',
                'description' => 'Bead-blasted 6061 aluminum riser that brings your display to ergonomic eye level while improving airflow and hiding cables.',
                'price_cents' => 5900,
                'compare_at_price_cents' => 7500,
                'stock' => 50,
                'image_url' => '/images/products/stand.svg',
                'badge' => 'Sale',
                'rating' => 4.88,
                'reviews_count' => 94,
                'is_featured' => false,
            ],
            [
                'category' => 'carry-lifestyle',
                'name' => 'Nomad Leather & Nylon Backpack',
                'slug' => 'nomad-leather-nylon-backpack',
                'sku' => 'SR-BAG-008',
                'description' => '22L weather-resistant ballistic nylon backpack with full-grain leather trim, suspended 16-inch laptop sleeve, and hidden passport pocket.',
                'price_cents' => 17900,
                'compare_at_price_cents' => null,
                'stock' => 14,
                'image_url' => '/images/products/backpack.svg',
                'badge' => 'Limited',
                'rating' => 4.95,
                'reviews_count' => 76,
                'is_featured' => true,
            ],
            [
                'category' => 'carry-lifestyle',
                'name' => 'Market Heavyweight Canvas Tote',
                'slug' => 'market-heavyweight-canvas-tote',
                'sku' => 'SR-TOT-009',
                'description' => '18oz organic Japanese cotton canvas carryall with reinforced bridle straps, interior bottle dividers, and zip security pouch.',
                'price_cents' => 4800,
                'compare_at_price_cents' => null,
                'stock' => 65,
                'image_url' => '/images/products/tote.svg',
                'badge' => null,
                'rating' => 4.72,
                'reviews_count' => 105,
                'is_featured' => false,
            ],
            [
                'category' => 'carry-lifestyle',
                'name' => 'Solis Polarized Acetate Frames',
                'slug' => 'solis-polarized-acetate-frames',
                'sku' => 'SR-SUN-010',
                'description' => 'Hand-finished Italian cellulose acetate sunglasses with UV400 polarized CR-39 lenses and five-barrel stainless hinges.',
                'price_cents' => 11500,
                'compare_at_price_cents' => 13500,
                'stock' => 22,
                'image_url' => '/images/products/sunglasses.svg',
                'badge' => 'Sale',
                'rating' => 4.82,
                'reviews_count' => 39,
                'is_featured' => false,
            ],
            [
                'category' => 'home-coffee',
                'name' => 'Kanso Electric Pour-Over Kettle',
                'slug' => 'kanso-electric-pour-over-kettle',
                'sku' => 'SR-KTL-011',
                'description' => 'Precision PID temperature-controlled 900ml gooseneck kettle with built-in brew stopwatch and matte-black stainless body.',
                'price_cents' => 13900,
                'compare_at_price_cents' => 15900,
                'stock' => 19,
                'image_url' => '/images/products/kettle.svg',
                'badge' => 'Best Seller',
                'rating' => 4.91,
                'reviews_count' => 131,
                'is_featured' => true,
            ],
            [
                'category' => 'home-coffee',
                'name' => 'Kyoto Glazed Ceramic Mug',
                'slug' => 'kyoto-glazed-ceramic-mug',
                'sku' => 'SR-MUG-012',
                'description' => 'Wheel-thrown 340ml stoneware mug with satin mineral glaze, heat-retaining thick wall, and ergonomic thumb rest.',
                'price_cents' => 2800,
                'compare_at_price_cents' => null,
                'stock' => 80,
                'image_url' => '/images/products/mug.svg',
                'badge' => 'New',
                'rating' => 4.87,
                'reviews_count' => 67,
                'is_featured' => false,
            ],
        ];

        $products = [];
        foreach ($productsData as $item) {
            $category = $categories[$item['category']];
            unset($item['category']);

            $products[$item['slug']] = Product::query()->updateOrCreate(
                ['slug' => $item['slug']],
                [
                    ...$item,
                    'category_id' => $category->id,
                    'gallery' => [$item['image_url']],
                    'is_active' => true,
                ],
            );
        }

        if (Order::query()->count() === 0) {
            $headphones = $products['sora-studio-anc-headphones'];
            $mug = $products['kyoto-glazed-ceramic-mug'];
            $subtotal = $headphones->price_cents + ($mug->price_cents * 2);

            $order = Order::query()->create([
                'order_number' => 'ORD-2026-1001',
                'user_id' => $customer->id,
                'customer_name' => $customer->name,
                'customer_email' => $customer->email,
                'customer_phone' => '+855 12 345 678',
                'shipping_address' => 'Street 240, Sangkat Chaktomuk',
                'shipping_city' => 'Phnom Penh',
                'shipping_postal_code' => '120207',
                'shipping_country' => 'Cambodia',
                'payment_method' => 'aba_khqr',
                'status' => 'processing',
                'subtotal_cents' => $subtotal,
                'shipping_cents' => 0,
                'discount_cents' => 0,
                'total_cents' => $subtotal,
                'notes' => 'Please call upon arrival at reception.',
            ]);

            OrderItem::query()->create([
                'order_id' => $order->id,
                'product_id' => $headphones->id,
                'product_name' => $headphones->name,
                'product_image' => $headphones->image_url,
                'unit_price_cents' => $headphones->price_cents,
                'quantity' => 1,
                'line_total_cents' => $headphones->price_cents,
            ]);

            OrderItem::query()->create([
                'order_id' => $order->id,
                'product_id' => $mug->id,
                'product_name' => $mug->name,
                'product_image' => $mug->image_url,
                'unit_price_cents' => $mug->price_cents,
                'quantity' => 2,
                'line_total_cents' => $mug->price_cents * 2,
            ]);
        }
    }
}
