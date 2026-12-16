<?php

namespace App\Providers;

use App\Models\Document;
use App\Observers\DocumentObserver;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    public function register(): void {}

    public function boot(): void
    {
        Model::unguard();

        Gate::before(function ($user, $ability) {
            if ($user->hasRole('Platform SuperAdmin')) {
                return true;
            }

            return null;
        });

        if (class_exists(Document::class) && class_exists(DocumentObserver::class)) {
            Document::observe(DocumentObserver::class);
        }
    }
}
