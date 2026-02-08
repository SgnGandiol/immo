<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Transaction extends Model
{
    protected $fillable = [
        'agency_id',
        'property_id',
        'lead_id',
        'agent_id',
        'type',
        'description',
        'amount',
        'currency',
        'status',
        'transaction_date',
        'commission_rate',
        'commission_amount',
        'payment_method',
        'reference',
        'metadata',
    ];

    protected $casts = [
        'transaction_date' => 'date',
        'metadata' => 'json',
    ];

    public function agency()
    {
        return $this->belongsTo(Agency::class);
    }

    public function property()
    {
        return $this->belongsTo(Property::class);
    }

    public function lead()
    {
        return $this->belongsTo(Lead::class);
    }

    public function agent()
    {
        return $this->belongsTo(User::class, 'agent_id');
    }
}
