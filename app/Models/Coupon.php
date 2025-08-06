<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

use Illuminate\Database\Eloquent\Factories\HasFactory;

class Coupon extends Model
{
    use HasFactory;

    protected $fillable = [
        'code',
        'type',
        'value',
        'active',
    ];

    public function courses()
    {
        return $this->belongsToMany(CourseList::class, 'coupon_course_list', 'coupon_id', 'course_list_id');
    }

    public function batches()
    {
        return $this->belongsToMany(Batch::class, 'coupon_batch', 'coupon_id', 'batch_id');
    }
}
