<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Lead extends Model
{
    protected $fillable = [
        'agency_id',
        'property_id',
        'first_name',
        'last_name',
        'email',
        'phone',
        'message',
        'status',
        'assigned_to',
        'source',
        'notes',
        'rating',
        'temperature',
    ];

    protected $casts = [
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    public function agency()
    {
        return $this->belongsTo(Agency::class);
    }

    public function property()
    {
        return $this->belongsTo(Property::class);
    }

    public function assignedTo()
    {
        return $this->belongsTo(User::class, 'assigned_to');
    }

    public function activities()
    {
        return $this->hasMany(LeadActivity::class)->orderBy('activity_date', 'desc');
    }

    public function visits()
    {
        return $this->hasMany(Visit::class);
    }

    public function transactions()
    {
        return $this->hasMany(Transaction::class);
    }
}
