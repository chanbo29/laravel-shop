import { Form, Head, Link, router, usePage } from '@inertiajs/react';
import { ShieldCheck, ShoppingBag, Truck, User } from 'lucide-react';
import { useState } from 'react';
import AppLogoIcon from '@/components/app-logo-icon';
import InputError from '@/components/input-error';
import PasswordInput from '@/components/password-input';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
/* @chisel-registration */
import { home, register } from '@/routes';
/* @end-chisel-registration */
import { store } from '@/routes/login';
import { request } from '@/routes/password';
/* @chisel-passkeys */
import PasskeyVerify from '@/components/passkey-verify';
/* @end-chisel-passkeys */

type Props = {
    status?: string;
    canResetPassword: boolean;
    demoLogin?: boolean;
};

const demoAccounts = [
    {
        role: 'admin',
        label: 'Admin',
        email: 'admin@sorashop.test',
        icon: ShieldCheck,
    },
    {
        role: 'customer',
        label: 'Customer',
        email: 'customer@sorashop.test',
        icon: User,
    },
];

export default function Login({
    status,
    canResetPassword,
    demoLogin,
}: Props) {
    const [pendingRole, setPendingRole] = useState<string | null>(null);
    const { errors: pageErrors } = usePage().props;

    const signInAs = (role: string) => {
        router.post(
            `/demo-login/${role}`,
            {},
            {
                onStart: () => setPendingRole(role),
                onFinish: () => setPendingRole(null),
            },
        );
    };

    return (
        <div className="grid min-h-svh bg-background lg:grid-cols-2">
            <Head title="Log in" />

            <aside className="hidden flex-col justify-between bg-neutral-950 p-12 text-white lg:flex">
                <Link href={home()} className="flex items-center gap-3">
                    <AppLogoIcon className="size-8 fill-current" />
                    <span className="text-lg font-semibold">Sora Shop</span>
                </Link>

                <div className="max-w-md space-y-6">
                    <h2 className="text-4xl leading-tight font-semibold">
                        Thoughtful gear for work and calm mornings.
                    </h2>
                    <ul className="space-y-3 text-neutral-300">
                        <li className="flex items-center gap-3">
                            <ShoppingBag className="size-5" />
                            Audio, desk, carry and coffee collections
                        </li>
                        <li className="flex items-center gap-3">
                            <Truck className="size-5" />
                            Track every order from your account
                        </li>
                    </ul>
                </div>

                <p className="text-sm text-neutral-500">Sora Shop demo store</p>
            </aside>

            <main className="flex items-center justify-center p-6 md:p-10">
                <div className="flex w-full max-w-sm flex-col gap-6">
                    <Link
                        href={home()}
                        className="flex items-center gap-2 font-semibold lg:hidden"
                    >
                        <AppLogoIcon className="size-7 fill-current" />
                        Sora Shop
                    </Link>

                    <div className="space-y-2">
                        <h1 className="text-2xl font-semibold">Welcome back</h1>
                        <p className="text-sm text-muted-foreground">
                            Log in to continue to your account.
                        </p>
                    </div>

                    {/* @chisel-passkeys */}
                    <PasskeyVerify />
                    {/* @end-chisel-passkeys */}

                    <Form
                        {...store.form()}
                        resetOnSuccess={['password']}
                        className="flex flex-col gap-6"
                    >
                        {({ processing, errors }) => (
                            <>
                                <div className="grid gap-6">
                                    <div className="grid gap-2">
                                        <Label htmlFor="email">Email address</Label>
                                        <Input
                                            id="email"
                                            type="email"
                                            name="email"
                                            required
                                            autoFocus
                                            tabIndex={1}
                                            autoComplete="email"
                                            placeholder="email@example.com"
                                        />
                                        <InputError message={errors.email} />
                                    </div>

                                    <div className="grid gap-2">
                                        <div className="flex items-center">
                                            <Label htmlFor="password">Password</Label>
                                            {canResetPassword && (
                                                <TextLink
                                                    href={request()}
                                                    className="ml-auto text-sm"
                                                    tabIndex={5}
                                                >
                                                    Forgot your password?
                                                </TextLink>
                                            )}
                                        </div>
                                        <PasswordInput
                                            id="password"
                                            name="password"
                                            required
                                            tabIndex={2}
                                            autoComplete="current-password"
                                            placeholder="Password"
                                        />
                                        <InputError message={errors.password} />
                                    </div>

                                    <div className="flex items-center space-x-3">
                                        <Checkbox
                                            id="remember"
                                            name="remember"
                                            tabIndex={3}
                                        />
                                        <Label htmlFor="remember">Remember me</Label>
                                    </div>

                                    <Button
                                        type="submit"
                                        className="mt-4 w-full"
                                        tabIndex={4}
                                        disabled={processing}
                                        data-test="login-button"
                                    >
                                        {processing && <Spinner />}
                                        Log in
                                    </Button>
                                </div>

                                {/* @chisel-registration */}
                                <div className="text-center text-sm text-muted-foreground">
                                    Don't have an account?{' '}
                                    <TextLink href={register()} tabIndex={5}>
                                        Sign up
                                    </TextLink>
                                </div>
                                {/* @end-chisel-registration */}
                            </>
                        )}
                    </Form>

                    {status && (
                        <div className="mb-4 text-center text-sm font-medium text-green-600">
                            {status}
                        </div>
                    )}

                    {demoLogin && (
                        <section className="space-y-3 rounded-xl border bg-muted/40 p-4">
                            <div>
                                <h2 className="text-sm font-medium">
                                    Try the demo
                                </h2>
                                <p className="text-xs text-muted-foreground">
                                    One click, no password needed.
                                </p>
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                                {demoAccounts.map((account) => (
                                    <Button
                                        key={account.role}
                                        type="button"
                                        variant="outline"
                                        className="h-auto flex-col gap-1 py-3"
                                        disabled={pendingRole !== null}
                                        onClick={() => signInAs(account.role)}
                                        title={account.email}
                                    >
                                        {pendingRole === account.role ? (
                                            <Spinner />
                                        ) : (
                                            <account.icon className="size-5" />
                                        )}
                                        <span>Log in as {account.label}</span>
                                    </Button>
                                ))}
                            </div>
                            <InputError message={pageErrors.demo} />
                        </section>
                    )}
                </div>
            </main>
        </div>
    );
}
