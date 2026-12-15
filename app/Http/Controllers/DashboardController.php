<?php

namespace App\Http\Controllers;

use App\Models\Order;
use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function __invoke(Request $request): Response
    {
        $user = $request->user();

        if ($user->is_admin) {
            return Inertia::render('dashboard', [
                'stats' => [
                    'revenue_cents' => (int) Order::query()->where('status', '!=', 'cancelled')->sum('total_cents'),
                    'orders_count' => Order::query()->count(),
                    'pending_orders_count' => Order::query()->where('status', 'pending')->count(),
                    'products_count' => Product::query()->count(),
                    'low_stock_count' => Product::query()->where('stock', '<=', 10)->count(),
                ],
                'recentOrders' => Order::query()->with('items')->latest()->limit(5)->get(),
                'lowStockProducts' => Product::query()->with('category')->where('stock', '<=', 15)->orderBy('stock')->limit(5)->get(),
            ]);
        }

        return Inertia::render('dashboard', [
            'stats' => [
                'my_orders_count' => Order::query()->where('user_id', $user->id)->count(),
                'my_spent_cents' => (int) Order::query()->where('user_id', $user->id)->where('status', '!=', 'cancelled')->sum('total_cents'),
            ],
            'recentOrders' => Order::query()
                ->with('items')
                ->where('user_id', $user->id)
                ->latest()
                ->limit(5)
                ->get(),
            'lowStockProducts' => [],
        ]);
    }
}
