import React, { useEffect } from 'react';
import { useForm } from '@inertiajs/react';
import { MultiSelectCombobox } from '@/components/ui/MultiSelectCombobox';

export default function Form({ coupon, onClose, courses, batches }) {
  const { data, setData, post, put, processing, errors, reset } = useForm({
    code: coupon?.code || '',
    type: coupon?.type || 'fixed',
    value: coupon?.value || '',
    course_ids: coupon?.course_ids || (coupon?.course_id ? [coupon.course_id] : []),
    batch_ids: coupon?.batch_ids || (coupon?.batch_id ? [coupon.batch_id] : []),
    active: coupon?.active || false,
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    const submitData = {
      ...data,
      course_ids: data.course_ids.length === 0 ? [] : data.course_ids,
      batch_ids: data.batch_ids.length === 0 ? [] : data.batch_ids,
    };

    if (coupon) {
      put(route('dashboard.coupons.update', coupon.id), {
        data: submitData,
        preserveScroll: true,
        onSuccess: () => onClose(),
      });
    } else {
      post(route('dashboard.coupons.store'), {
        data: submitData,
        preserveScroll: true,
        onSuccess: () => onClose(),
      });
    }
  };

  useEffect(() => {
    return () => {
      reset();
    };
  }, []);

  return (
    <form onSubmit={handleSubmit} className="p-6 space-y-6">
      <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-4">
        {coupon ? 'Edit Coupon' : 'Add New Coupon'}
      </h2>

      {/* Code */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Coupon Code <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={data.code}
          onChange={(e) => setData('code', e.target.value)}
          className="mt-1 block w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
        />
        {errors.code && <p className="text-red-500 text-sm mt-1">{errors.code}</p>}
      </div>

      {/* Type */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Discount Type <span className="text-red-500">*</span>
        </label>
        <select
          value={data.type}
          onChange={(e) => setData('type', e.target.value)}
          className="mt-1 block w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
        >
          <option value="fixed">Fixed Amount</option>
          <option value="percent">Percentage</option>
        </select>
        {errors.type && <p className="text-red-500 text-sm mt-1">{errors.type}</p>}
      </div>

      {/* Value */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Discount Value <span className="text-red-500">*</span>
        </label>
        <input
          type="number"
          step="0.01"
          value={data.value}
          onChange={(e) => setData('value', e.target.value)}
          className="mt-1 block w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
        />
        {errors.value && <p className="text-red-500 text-sm mt-1">{errors.value}</p>}
      </div>

      {/* Course */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Applicable Course (Optional)
        </label>
        <MultiSelectCombobox
          options={courses}
          selectedValues={data.course_ids}
          onValueChange={(values) => setData('course_ids', values)}
          placeholder="Select Courses"
          labelKey="title"
          valueKey="id"
        />
        {errors.course_ids && <p className="text-red-500 text-sm mt-1">{errors.course_ids}</p>}
      </div>

      {/* Batch */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Applicable Batch (Optional)
        </label>
        <MultiSelectCombobox
          options={batches}
          selectedValues={data.batch_ids}
          onValueChange={(values) => setData('batch_ids', values)}
          placeholder="Select Batches"
          labelKey="displayLabel"
          valueKey="id"
        />
        {errors.batch_ids && <p className="text-red-500 text-sm mt-1">{errors.batch_ids}</p>}
      </div>

      {/* Active */}
      <div className="flex items-center space-x-2">
        <input
          type="checkbox"
          id="active"
          checked={data.active}
          onChange={(e) => setData('active', e.target.checked)}
          className="rounded border-gray-300 dark:border-gray-600 dark:bg-gray-700"
        />
        <label htmlFor="active" className="text-sm text-gray-700 dark:text-gray-300">
          Is Active?
        </label>
      </div>

      {/* Submit & Cancel */}
      <div className="mt-6 flex justify-end space-x-4">
        <button
          type="button"
          onClick={onClose}
          className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold px-4 py-2 rounded-lg transition"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={processing}
          className="px-4 py-2 bg-primary text-white rounded hover:bg-primary/90 transition"
        >
          {coupon ? 'Update Coupon' : 'Create Coupon'}
        </button>
      </div>
    </form>
  );
}
