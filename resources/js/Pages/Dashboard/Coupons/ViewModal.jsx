
import React from 'react';
import Modal from '@/components/dashboard/Modal';

export default function ViewModal({ show, onClose, coupon }) {
  if (!show || !coupon) {
    return null;
  }

  return (
    <Modal show={show} onClose={onClose} maxWidth="xl">
      <div className="p-6 space-y-6 text-gray-800 dark:text-gray-100">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
          Coupon Details: {coupon.code}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Coupon Details */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6 col-span-full">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">General Information</h3>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Code</p>
                <p className="font-medium">{coupon.code}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Type</p>
                <p className="font-medium capitalize">{coupon.type}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Value</p>
                <p className="font-medium">{coupon.value}{coupon.type === 'percent' ? '%' : '৳'}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Status</p>
                <p className="font-medium">
                  <span className={`px-2 inline-flex text-xs font-semibold rounded-full ${
                    coupon.active ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
                  }`}>
                    {coupon.active ? 'Active' : 'Inactive'}
                  </span>
                </p>
              </div>
            </div>
          </div>

          {/* Applicable Courses */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6 col-span-full">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Applicable Courses</h3>
            {coupon.courses && coupon.courses.length > 0 ? (
              <ul className="list-disc list-inside space-y-1">
                {coupon.courses.map((course) => (
                  <li key={course.id} className="text-gray-700 dark:text-gray-300">
                    {course.title} ({course.course_id})
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-500 dark:text-gray-400">No specific courses applied.</p>
            )}
          </div>

          {/* Applicable Batches */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6 col-span-full">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Applicable Batches</h3>
            {coupon.batches && coupon.batches.length > 0 ? (
              <ul className="list-disc list-inside space-y-1">
                {coupon.batches.map((batch) => (
                  <li key={batch.id} className="text-gray-700 dark:text-gray-300">
                    {batch.batch_name} (Batch {batch.batch_number})
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-500 dark:text-gray-400">No specific batches applied.</p>
            )}
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-md hover:bg-gray-300 dark:hover:bg-gray-600 transition"
          >
            Close
          </button>
        </div>
      </div>
    </Modal>
  );
}
