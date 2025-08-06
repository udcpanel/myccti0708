<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Batch extends Model
{
    use HasFactory;

    protected $fillable = [
        'batch_number',
        'batch_name',
        'batch_session',
        'admission_start_date',
        'admission_end_date',
        'is_admission_ongoing',
    ];

    public function preferredBatchTimes()
    {
        return $this->belongsToMany(PreferredBatchTime::class, 'batch_preferred_batch_time');
    }
}