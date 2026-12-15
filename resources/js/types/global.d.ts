import type { Auth } from '@/types/auth';
import type { CartSummary, FlashMessages, NavCategory } from '@/types/shop';

declare module 'react' {
    interface InputHTMLAttributes<T> {
        passwordrules?: string;
    }
}

declare module '@inertiajs/core' {
    export interface InertiaConfig {
        sharedPageProps: {
            name: string;
            auth: Auth;
            sidebarOpen: boolean;
            cart: CartSummary;
            navCategories: NavCategory[];
            flash: FlashMessages;
            [key: string]: unknown;
        };
    }
}
