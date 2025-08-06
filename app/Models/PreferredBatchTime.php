<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class PreferredBatchTime extends Model
{
    use HasFactory;

    protected $fillable = [
        'shift',
        'start_time',
        'end_time',
    ];

    public function batches()
    {
        return $this->belongsToMany(Batch::class, 'batch_preferred_batch_time');
    }
}
