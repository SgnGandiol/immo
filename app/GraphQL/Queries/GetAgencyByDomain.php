<?php

namespace App\GraphQL\Queries;

use App\Models\Agency;

class GetAgencyByDomain
{
    public function resolve($_, array $args)
    {
        $host = request()->getHost();
        
        // Détection par domaine personnalisé
        $agency = Agency::where('domain', $host)
            ->orWhere('domain', 'like', '%' . $host . '%')
            ->first();

        // Détection par sous-domaine
        if (!$agency) {
            $parts = explode('.', $host);
            if (count($parts) >= 3) {
                $subdomain = $parts[0];
                $agency = Agency::where('subdomain', $subdomain)->first();
            }
        }

        if (!$agency) {
            throw new \Exception('Agency not found');
        }

        return $agency;
    }
}
