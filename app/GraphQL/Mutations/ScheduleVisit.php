<?php

namespace App\GraphQL\Mutations;

use App\Models\Visit;
use Illuminate\Support\Facades\Auth;

class ScheduleVisit
{
    public function resolve($_, array $args)
    {
        $user = Auth::user();

        if (!$user || !in_array($user->role, ['agency_admin', 'agent'])) {
            throw new \Exception('Unauthorized');
        }

        $visit = Visit::create([
            'property_id' => $args['input']['propertyId'],
            'lead_id' => $args['input']['leadId'],
            'agent_id' => $args['input']['agentId'] ?? $user->id,
            'agency_id' => $user->agency_id,
            'scheduled_at' => $args['input']['scheduledAt'],
            'notes' => $args['input']['notes'] ?? null,
            'status' => 'scheduled',
        ]);

        return $visit;
    }
}
