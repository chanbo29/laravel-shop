<?php

namespace App\Http\Controllers;

use App\Models\Order;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class OrderController extends Controller
{
    public function index(Request $request): Response
    {
        $orders = Order::query()
            ->with('items')
            ->where('user_id', $request->user()->id)
            ->latest()
            ->get();

        return Inertia::render('orders/index', [
            'orders' => $orders,
        ]);
    }

    public function show(Request $request, Order $order): Response
    {
        $user = $request->user();
        /** @var list<int> $recentOrders */
        $recentOrders = $request->session()->get('recent_orders', []);

        $canView = ($user !== null && ($user->is_admin || $order->user_id === $user->id))
            || in_array($order->id, $recentOrders, true);

        if (! $canView) {
            abort(403);
        }

        $order->load('items');

        return Inertia::render('orders/show', [
            'order' => $order,
        ]);
    }
}
