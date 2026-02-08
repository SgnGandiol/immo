<?php

namespace App\GraphQL\Mutations;

use App\Models\Transaction;
use Illuminate\Support\Facades\Auth;

class CreateTransaction
{
    public function resolve($_, array $args)
    {
        $user = Auth::user();

        if (!$user || !in_array($user->role, ['super_admin', 'agency_admin'])) {
            throw new \Exception('Unauthorized');
        }

        $commissionAmount = null;
        if (isset($args['input']['commissionRate'])) {
            $commissionAmount = ($args['input']['amount'] * $args['input']['commissionRate']) / 100;
        }

        $transaction = Transaction::create([
            'agency_id' => $args['input']['agencyId'] ?? $user->agency_id,
            'property_id' => $args['input']['propertyId'] ?? null,
            'lead_id' => $args['input']['leadId'] ?? null,
            'agent_id' => $args['input']['agentId'] ?? null,
            'type' => $args['input']['type'],
            'description' => $args['input']['description'],
            'amount' => $args['input']['amount'],
            'currency' => $args['input']['currency'] ?? 'EUR',
            'status' => $args['input']['status'] ?? 'pending',
            'transaction_date' => $args['input']['transactionDate'] ?? now(),
            'commission_rate' => $args['input']['commissionRate'] ?? null,
            'commission_amount' => $commissionAmount,
            'payment_method' => $args['input']['paymentMethod'] ?? null,
            'reference' => $args['input']['reference'] ?? null,
            'metadata' => $args['input']['metadata'] ?? null,
        ]);

        return $transaction;
    }
}
