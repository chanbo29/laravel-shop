<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Validation\ValidationException;

class DemoLoginController extends Controller
{
    private const ACCOUNTS = [
        'admin' => 'admin@sorashop.test',
        'customer' => 'customer@sorashop.test',
    ];

    public function __invoke(Request $request, string $role): RedirectResponse
    {
        abort_unless((bool) config('app.demo_login'), 404);

        $user = User::query()->where('email', self::ACCOUNTS[$role])->first();

        if ($user === null) {
            throw ValidationException::withMessages([
                'demo' => 'This demo account is not available. Run the database seeder again.',
            ]);
        }

        Auth::login($user);
        $request->session()->regenerate();

        return redirect()->intended(route('dashboard'));
    }
}
