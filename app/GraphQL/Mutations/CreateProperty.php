<?php

namespace App\GraphQL\Mutations;

use App\Models\Property;
use Illuminate\Support\Facades\Auth;

class CreateProperty
{
    public function resolve($_, array $args)
    {
        $user = Auth::user();

        if (!$user || !in_array($user->role, ['agency_admin', 'agent'])) {
            throw new \Exception('Unauthorized');
        }

        $property = Property::create([
            'agency_id' => $user->agency_id,
            'created_by' => $user->id,
            'title' => $args['input']['title'],
            'description' => $args['input']['description'] ?? null,
            'type' => $args['input']['type'],
            'price' => $args['input']['price'],
            'currency' => $args['input']['currency'] ?? 'EUR',
            'bedrooms' => $args['input']['bedrooms'] ?? null,
            'bathrooms' => $args['input']['bathrooms'] ?? null,
            'living_area' => $args['input']['livingArea'] ?? null,
            'land_area' => $args['input']['landArea'] ?? null,
            'address' => $args['input']['address'],
            'city' => $args['input']['city'],
            'postal_code' => $args['input']['postalCode'] ?? null,
            'country' => $args['input']['country'],
            'latitude' => $args['input']['latitude'] ?? null,
            'longitude' => $args['input']['longitude'] ?? null,
            'features' => $args['input']['features'] ?? null,
            'amenities' => $args['input']['amenities'] ?? null,
            'status' => 'available',
        ]);

        return $property;
    }
}
