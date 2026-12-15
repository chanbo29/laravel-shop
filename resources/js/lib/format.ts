import type { OrderStatus } from '@/types/shop';

export function formatMoney(cents: number): string {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
    }).format(cents / 100);
}

export function discountPercent(
    priceCents: number,
    compareAtCents: number | null,
): number | null {
    if (!compareAtCents || compareAtCents <= priceCents) {
        return null;
    }

    return Math.round(((compareAtCents - priceCents) / compareAtCents) * 100);
}

export const ORDER_STATUS_META: Record<
    OrderStatus,
    { label: string; className: string }
> = {
    pending: {
        label: 'Pending',
        className:
            'border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300',
    },
    processing: {
        label: 'Processing',
        className:
            'border-sky-500/30 bg-sky-500/10 text-sky-700 dark:text-sky-300',
    },
    shipped: {
        label: 'Shipped',
        className:
            'border-violet-500/30 bg-violet-500/10 text-violet-700 dark:text-violet-300',
    },
    delivered: {
        label: 'Delivered',
        className:
            'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
    },
    cancelled: {
        label: 'Cancelled',
        className:
            'border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300',
    },
};

export const PAYMENT_METHOD_LABELS: Record<
    'card' | 'aba_khqr' | 'cod',
    string
> = {
    card: 'Credit / Debit Card',
    aba_khqr: 'ABA Pay / KHQR',
    cod: 'Cash on Delivery',
};
