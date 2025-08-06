import React from 'react';

export default function Step2SelectCourse({ form, handleChange, errors, courses, batches, applyCoupon, discount, coupon }) {
  const handleApplyCoupon = () => {
    applyCoupon(form.coupon_code);
  };

  const selectedBatch = batches.find(batch => String(batch.batch_number) === String(form.batch));

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Course Selection */}
      <div>
        <label htmlFor="course_id" className="block text-sm font-medium text-gray-700 mb-2">Select Course</label>
        <select
          name="course_id"
          id="course_id"
          value={form.course_id}
          onChange={handleChange}
          className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500/50 bg-gray-50 text-gray-800 transition duration-200 ease-in-out
            ${errors.course_id ? 'border-red-500' : 'border-gray-300'}
          }`}
        >
          <option value="">-- Select Course --</option>
          {courses.map((course) => (
            <option key={course.id} value={course.course_id}>
              {course.title} - ৳{Number(course.course_fee).toLocaleString()}
            </option>
          ))}
        </select>
        {errors.course_id && (
          <p className="text-red-600 text-xs mt-1">{errors.course_id}</p>
        )}
      </div>

      {/* Batch Selection */}
      <div>
        <label htmlFor="batch" className="block text-sm font-medium text-gray-700 mb-2">Select Batch</label>
        <select
          name="batch"
          id="batch"
          value={form.batch}
          onChange={handleChange}
          className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500/50 bg-gray-50 text-gray-800 transition duration-200 ease-in-out
            ${errors.batch ? 'border-red-500' : 'border-gray-300'}
          }`}
        >
          <option value="">-- Select Batch --</option>
          {batches.map((batch) => (
            <option
              key={batch.batch_number}
              value={batch.batch_number}
              disabled={!batch.is_admission_ongoing}
            >
              {batch.label}
            </option>
          ))}
        </select>
        {errors.batch && <p className="text-red-600 text-xs mt-1">{errors.batch}</p>}
      </div>

      {/* Preferred Batch Time */}
      <div>
        <label htmlFor="preferred_batch_time" className="block text-sm font-medium text-gray-700 mb-2">Preferred Batch Time</label>
        <select
          name="preferred_batch_time"
          id="preferred_batch_time"
          value={form.preferred_batch_time}
          onChange={handleChange}
          className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500/50 bg-gray-50 text-gray-800 transition duration-200 ease-in-out
            ${errors.preferred_batch_time ? 'border-red-500' : 'border-gray-300'}
          }`}
        >
          <option value="">-- Select Preferred Time --</option>
          {selectedBatch && selectedBatch.preferred_batch_times.map((time) => (
            <option key={time.id} value={time.id}>
              {time.displayLabel}
            </option>
          ))}
        </select>
        {errors.preferred_batch_time && (
          <p className="text-red-600 text-xs mt-1">{errors.preferred_batch_time}</p>
        )}
      </div>

      {/* Coupon Code */}
      <div className="md:col-span-2">
        <label htmlFor="coupon_code" className="block text-sm font-medium text-gray-700 mb-2">Coupon Code (Optional)</label>
        <div className="flex items-center">
          <input
            type="text"
            name="coupon_code"
            id="coupon_code"
            value={form.coupon_code}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-l-lg focus:outline-none focus:ring-2 focus:ring-red-500/50 bg-gray-50 text-gray-800 transition duration-200 ease-in-out"
          />
          <button
            type="button"
            onClick={handleApplyCoupon}
            className="px-4 py-2 bg-[#FF2323] text-white rounded-r-lg hover:bg-red-700 transition-all duration-300 ease-in-out"
          >
            Apply
          </button>
        </div>
      </div>

      {/* Selected Summary */}
      {(form.course_id || form.batch || form.preferred_batch_time) && (() => {
        const selectedCourse = courses.find(
          (c) => String(c.course_id) === String(form.course_id)
        );

        const originalFee = selectedCourse ? Number(selectedCourse.course_fee) : 0;
        const finalFee = originalFee - discount;

        return (
          <div className="md:col-span-2 mt-4 p-6 bg-red-50 border border-red-200 rounded-xl shadow-sm">
            <h3 className="text-xl font-bold text-red-700 mb-3">Selected Summary</h3>
            <ul className="text-base text-gray-700 space-y-2">
              {selectedCourse && (
                <>
                  <li>
                    <strong>Course:</strong>{' '}
                    <span className="text-red-600 font-semibold">{selectedCourse.title}</span>
                  </li>
                  <li>
                    <strong>Original Fee:</strong>{' '}
                    <span className="text-red-600 font-semibold">
                      ৳{originalFee.toLocaleString()}
                    </span>
                  </li>
                  {coupon && (
                    <>
                      <li>
                        <strong>Coupon Applied:</strong>{' '}
                        <span className="text-green-600 font-semibold">{coupon.code}</span>
                      </li>
                      <li>
                        <strong>Discount:</strong>{' '}
                        <span className="text-green-600 font-semibold">
                          - ৳{discount.toLocaleString()}
                        </span>
                      </li>
                    </>
                  )}
                  <li>
                    <strong>Payable Fee:</strong>{' '}
                    <span className="text-red-600 font-semibold">
                      ৳{finalFee.toLocaleString()}
                      <small className="text-gray-500 ml-2">(after adjustments)</small>
                    </span>
                  </li>
                </>
              )}
              {form.batch && (
                <li>
                  <strong>Batch:</strong>{' '}
                  <span className="text-red-600 font-semibold">{form.batch}</span>
                </li>
              )}
              {form.preferred_batch_time && selectedBatch && (
                <li>
                  <strong>Preferred Time:</strong>{' '}
                  <span className="text-red-600 font-semibold">
                    {selectedBatch.preferred_batch_times.find(time => String(time.id) === String(form.preferred_batch_time))?.displayLabel}
                  </span>
                </li>
              )}
            </ul>
          </div>
        );
      })()}
    </div>
  );
}
