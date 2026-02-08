<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Plan extends Model
{
    protected $fillable = [
        'name',
        'description',
        'price',
        'billing_cycle',
        'limits',
        'features',
        'is_active',
    ];

    protected $casts = [
        'limits' => 'json',
        'features' => 'json',
        'is_active' => 'boolean',
    ];

    public function agencies()
    {
        return $this->hasMany(Agency::class);
    }
}
