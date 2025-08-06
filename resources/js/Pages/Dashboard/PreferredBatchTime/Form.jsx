import React, { useEffect } from 'react';
import { useForm } from '@inertiajs/react';

export default function Form({ preferredBatchTime, onClose }) {
  const {
    data,
    setData,
    post,
    put,
    processing,
    errors,
    reset,
  } = useForm({
    shift: preferredBatchTime?.shift || '',
    start_time: preferredBatchTime?.start_time || '',
    end_time: preferredBatchTime?.end_time || '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    const request = preferredBatchTime
      ? put(route('dashboard.preferred-batch-times.update', preferredBatchTime.id), {
          preserveScroll: true,
          onSuccess: () => onClose(),
        })
      : post(route('dashboard.preferred-batch-times.store'), {
          preserveScroll: true,
          onSuccess: () => onClose(),
        });
  };

  useEffect(() => {
    return () => reset();
  }, []);

  return (
    <form onSubmit={handleSubmit} className="p-6 space-y-6">
      <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-4">
        {preferredBatchTime ? 'Edit Preferred Batch Time' : 'Add New Preferred Batch Time'}
      </h2>

      {/* Shift */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Shift <span className="text-red-500">*</span>
        </label>
        <select
          value={data.shift}
          onChange={(e) => setData('shift', e.target.value)}
          className="mt-1 block w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
        >
          <option value="">Select Shift</option>
          <option value="Morning">Morning</option>
          <option value="Afternoon">Afternoon</option>
          <option value="Evening">Evening</option>
          <option value="Weekend">Weekend</option>
        </select>
        {errors.shift && <p className="text-red-500 text-sm mt-1">{errors.shift}</p>}
      </div>

      {/* Start Time */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Start Time <span className="text-red-500">*</span>
        </label>
        <input
          type="time"
          value={data.start_time}
          onChange={(e) => setData('start_time', e.target.value)}
          className="mt-1 block w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
        />
        {errors.start_time && <p className="text-red-500 text-sm mt-1">{errors.start_time}</p>}
      </div>

      {/* End Time */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          End Time <span className="text-red-500">*</span>
        </label>
        <input
          type="time"
          value={data.end_time}
          onChange={(e) => setData('end_time', e.target.value)}
          className="mt-1 block w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
        />
        {errors.end_time && <p className="text-red-500 text-sm mt-1">{errors.end_time}</p>}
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
          {preferredBatchTime ? 'Update' : 'Create'}
        </button>
      </div>
    </form>
  );
}