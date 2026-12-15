export type Category = {
    id: number;
    name: string;
    slug: string;
    description: string | null;
    icon: string | null;
    sort_order: number;
    products_count?: number;
};

export type NavCategory = Pick<Category, 'id' | 'name' | 'slug' | 'icon'>;

export type Product = {
    id: number;
    category_id: number;
    category?: Category;
    name: string;
    slug: string;
    sku: string;
    description: string;
    price_cents: number;
    compare_at_price_cents: number | null;
    stock: number;
    image_url: string;
    gallery: string[] | null;
    badge: string | null;
    rating: number;
    reviews_count: number;
    is_featured: boolean;
    is_active: boolean;
    created_at: string;
    updated_at: string;
};

export type CartItem = {
    product_id: number;
    name: string;
    slug: string;
    sku: string;
    category_name: string;
    image_url: string;
    unit_price_cents: number;
    compare_at_price_cents: number | null;
    stock: number;
    quantity: number;
    line_total_cents: number;
};

export type CartSummary = {
    items: CartItem[];
    count: number;
    subtotal_cents: number;
    discount_cents: number;
    coupon_code: string | null;
    shipping_cents: number;
    total_cents: number;
    free_shipping_threshold_cents: number;
};

export type OrderStatus =
    | 'pending'
    | 'processing'
    | 'shipped'
    | 'delivered'
    | 'cancelled';

export type OrderItem = {
    id: number;
    order_id: number;
    product_id: number | null;
    product_name: string;
    product_image: string;
    unit_price_cents: number;
    quantity: number;
    line_total_cents: number;
};

export type Order = {
    id: number;
    order_number: string;
    user_id: number | null;
    customer_name: string;
    customer_email: string;
    customer_phone: string;
    shipping_address: string;
    shipping_city: string;
    shipping_postal_code: string;
    shipping_country: string;
    payment_method: 'card' | 'aba_khqr' | 'cod';
    status: OrderStatus;
    subtotal_cents: number;
    shipping_cents: number;
    discount_cents: number;
    total_cents: number;
    notes: string | null;
    items?: OrderItem[];
    created_at: string;
    updated_at: string;
};

export type FlashMessages = {
    success: string | null;
    error: string | null;
};
