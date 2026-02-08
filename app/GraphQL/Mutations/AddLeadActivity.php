<?php

namespace App\GraphQL\Mutations;

use App\Models\LeadActivity;
use Illuminate\Support\Facades\Auth;

class AddLeadActivity
{
    public function resolve($_, array $args)
    {
        $user = Auth::user();

        if (!$user) {
            throw new \Exception('Unauthorized');
        }

        $activity = LeadActivity::create([
            'lead_id' => $args['input']['leadId'],
            'user_id' => $user->id,
            'type' => $args['input']['type'],
            'title' => $args['input']['title'],
            'description' => $args['input']['description'] ?? null,
            'activity_date' => $args['input']['activityDate'] ?? now(),
            'duration' => $args['input']['duration'] ?? null,
            'metadata' => $args['input']['metadata'] ?? null,
        ]);

        return $activity;
    }
}
