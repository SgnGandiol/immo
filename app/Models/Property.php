<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Property extends Model
{
    use HasFactory;

    protected $fillable = [
        'agency_id',
        'created_by',
        'title',
        'description',
        'type',
        'price',
        'currency',
        'bedrooms',
        'bathrooms',
        'living_area',
        'land_area',
        'address',
        'city',
        'postal_code',
        'country',
        'latitude',
        'longitude',
        'status',
        'features',
        'amenities',
        'published_at',
    ];

    protected $casts = [
        'features' => 'json',
        'amenities' => 'json',
        'published_at' => 'datetime',
    ];

    public function agency()
    {
        return $this->belongsTo(Agency::class);
    }

    public function createdBy()
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    public function media(): HasMany
    {
        return $this->hasMany(Media::class);
    }

    public function leads(): HasMany
    {
        return $this->hasMany(Lead::class);
    }
}
