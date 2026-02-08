<?php

namespace App\Http\Middleware;

use App\Models\Agency;
use Closure;
use Illuminate\Http\Request;

class DetectAgency
{
    public function handle(Request $request, Closure $next)
    {
        $host = $request->getHost();
        $agency = null;

        // Détection par domaine personnalisé
        $agency = Agency::where('domain', $host)->first();

        // Détection par sous-domaine
        if (!$agency) {
            $parts = explode('.', $host);
            if (count($parts) >= 3) {
                $subdomain = $parts[0];
                $agency = Agency::where('subdomain', $subdomain)->first();
            }
        }

        if ($agency) {
            $request->attributes->set('agency', $agency);
            $request->attributes->set('agency_id', $agency->id);
        }

        return $next($request);
    }
}
