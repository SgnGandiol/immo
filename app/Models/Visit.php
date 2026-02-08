<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Visit extends Model
{
    protected $fillable = [
        'property_id',
        'lead_id',
        'agent_id',
        'agency_id',
        'scheduled_at',
        'completed_at',
        'status',
        'notes',
        'rating',
        'feedback',
        'photos',
    ];

    protected $casts = [
        'scheduled_at' => 'datetime',
        'completed_at' => 'datetime',
        'feedback' => 'json',
        'photos' => 'json',
    ];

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

    public function agency()
    {
        return $this->belongsTo(Agency::class);
    }
}
