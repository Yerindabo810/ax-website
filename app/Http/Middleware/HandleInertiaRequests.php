<?php

namespace App\Http\Middleware;

use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that's loaded on the first page visit.
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determines the current asset version.
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        $basePath = rtrim($request->getBaseUrl(), '/');
        if ($basePath === '/index.php') {
            $basePath = '';
        } elseif (str_ends_with($basePath, '/index.php')) {
            $basePath = substr($basePath, 0, -strlen('/index.php'));
        }

        return [
            ...parent::share($request),
            'basePath' => $basePath,
            'currentPath' => '/' . ltrim($request->path(), '/'),
            'flash' => [
                'success' => fn () => $request->session()->get('success'),
                'error' => fn () => $request->session()->get('error'),
            ],
        ];
    }
}
