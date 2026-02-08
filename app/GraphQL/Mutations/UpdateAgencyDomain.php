<?php

namespace App\GraphQL\Mutations;

use App\Models\Agency;
use Illuminate\Support\Facades\Auth;

class UpdateAgencyDomain
{
    public function resolve($_, array $args)
    {
        $user = Auth::user();

        if (!$user || !in_array($user->role, ['super_admin', 'agency_admin'])) {
            throw new \Exception('Unauthorized');
        }

        $agency = Agency::findOrFail($args['id']);

        // Check if user is agency admin of this agency or super admin
        if ($user->role === 'agency_admin' && $user->agency_id !== $agency->id) {
            throw new \Exception('Unauthorized');
        }

        // Validate domain uniqueness
        if (isset($args['domain']) && $args['domain']) {
            $existing = Agency::where('domain', $args['domain'])
                ->where('id', '!=', $agency->id)
                ->first();
            
            if ($existing) {
                throw new \Exception('This domain is already in use');
            }
        }

        // Validate subdomain uniqueness
        if (isset($args['subdomain']) && $args['subdomain']) {
            $existing = Agency::where('subdomain', $args['subdomain'])
                ->where('id', '!=', $agency->id)
                ->first();
            
            if ($existing) {
                throw new \Exception('This subdomain is already in use');
            }
        }

        if (isset($args['domain'])) {
            $agency->domain = $args['domain'];
        }

        if (isset($args['subdomain'])) {
            $agency->subdomain = $args['subdomain'];
        }

        $agency->save();

        return $agency;
    }
}
