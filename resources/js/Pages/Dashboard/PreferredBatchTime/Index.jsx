import React, { useState, useEffect, useRef } from 'react';
import { Head, useForm, router, usePage } from '@inertiajs/react';
import AppLayout from '@/Layouts/app-layout';
import Modal from '@/components/dashboard/Modal';
import FlashMessage from '@/components/flashMessage/FlashMessage';
import { route } from 'ziggy-js';
import Form from './Form';

const breadcrumbs = [
  {
    title: 'Preferred Batch Times',
    href: route('dashboard.preferred-batch-times.index'),
  },
  {
    title: 'List',
  },
];

export default function Index({ preferredBatchTimes, filters }) {
  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [searchText, setSearchText] = useState(filters.search || '');
  const searchInput = useRef();
  const page = usePage();
  const flash = page.props?.flash || {};
  const [showFlash, setShowFlash] = useState(false);

  useEffect(() => {
    if (flash.success || flash.error) {
      setShowFlash(true);
      const timeout = setTimeout(() => setShowFlash(false), 3000);
      return () => clearTimeout(timeout);
    }
  }, [flash]);

  const openModal = (item = null) => {
    setEditingItem(item);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingItem(null);
  };

  const handleSearch = (e) => {
    setSearchText(e.target.value);
    router.get(
      route('dashboard.preferred-batch-times.index'),
      { ...filters, search: e.target.value },
      { preserveScroll: true, preserveState: true }
    );
  };

  const formatTime = (time) => {
    if (!time) return '-';
    const [hours, minutes] = time.split(':');
    const date = new Date();
    date.setHours(hours, minutes);
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
  };


  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <Head title="Preferred Batch Times" />
      <FlashMessage />

      <div className="p-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-800 dark:text-white">
              Preferred Batch Time Management
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              Manage all preferred batch times in one place
            </p>
          </div>
          <button
            onClick={() => openModal()}
            className="text-green-600 hover:text-green-900 dark:hover:text-green-400 bg-green-50 dark:bg-green-900/30 hover:bg-green-100 dark:hover:bg-green-900/50 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors inline-flex items-center shadow-md"
          >
            ➕ Add New
          </button>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-4 mb-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="relative w-full sm:w-96">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <input
                ref={searchInput}
                type="text"
                placeholder="Search..."
                value={searchText}
                onChange={handleSearch}
                className="pl-10 w-full rounded-lg border-gray-300 dark:border-gray-600 p-2.5 dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400">
              {preferredBatchTimes.total} {preferredBatchTimes.total === 1 ? 'item' : 'items'} found
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
              <thead className="bg-gray-50 dark:bg-gray-700">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">#</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Shift</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Time Range</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                {preferredBatchTimes.data.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="px-6 py-4 text-center text-gray-500 dark:text-gray-400">
                      No items found. {searchText && 'Try a different search term.'}
                    </td>
                  </tr>
                ) : (
                  preferredBatchTimes.data.map((item, index) => (
                    <tr key={item.id} className="hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                      <td className="px-6 py-4 text-sm font-medium text-gray-900 dark:text-white">{preferredBatchTimes.from + index}</td>
                      <td className="px-6 py-4 text-sm text-gray-900 dark:text-white">{item.shift}</td>
                      <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400">{formatTime(item.start_time)} - {formatTime(item.end_time)}</td>
                      <td className="px-6 py-4 text-right text-sm font-medium">
                        <div className="flex justify-end space-x-2">
                          <button
                            onClick={() => openModal(item)}
                            className="text-primary-600 hover:text-primary-900 dark:hover:text-primary-400 bg-primary-50 dark:bg-primary-900/30 hover:bg-primary-100 dark:hover:bg-primary-900/50 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors"
                          >
                             Edit
                          </button>
                          <DeleteButton id={item.id} />
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {preferredBatchTimes.data.length > 0 && (
            <div className="bg-gray-50 dark:bg-gray-700 px-6 py-3 flex flex-col sm:flex-row items-center justify-between border-t border-gray-200 dark:border-gray-600">
              <div className="text-sm text-gray-500 dark:text-gray-400 mb-2 sm:mb-0">
                Showing <span className="font-medium">{preferredBatchTimes.from}</span> to <span className="font-medium">{preferredBatchTimes.to}</span> of{' '}
                <span className="font-medium">{preferredBatchTimes.total}</span> items
              </div>
              <div className="flex space-x-1">
                {preferredBatchTimes.links.map((link, i) => (
                  <button
                    key={i}
                    disabled={!link.url}
                    onClick={() => {
                      if (link.url) {
                        router.visit(link.url);
                      }
                    }}
                    className={`px-3 py-1 rounded-md text-sm font-medium ${
                      link.active
                        ? 'bg-primary-600 text-white'
                        : 'text-gray-500 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-600'
                    } ${!link.url ? 'opacity-50 cursor-not-allowed' : ''}`}
                    dangerouslySetInnerHTML={{ __html: link.label }}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <Modal show={showModal} onClose={closeModal} maxWidth="lg">
        <Form preferredBatchTime={editingItem} onClose={closeModal} />
      </Modal>
    </AppLayout>
  );
}

function DeleteButton({ id }) {
  const [confirm, setConfirm] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const { delete: destroy } = useForm();

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await destroy(route('dashboard.preferred-batch-times.destroy', id));
    } catch (error) {
      console.error('Delete failed:', error);
    } finally {
      setIsDeleting(false);
      setConfirm(false);
    }
  };

  return (
    <>
      <button
        onClick={() => setConfirm(true)}
        className="text-red-600 hover:text-red-900 dark:hover:text-red-400 bg-red-50 dark:bg-red-900/30 hover:bg-red-100 dark:hover:bg-red-900/50 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors"
      >
         Delete
      </button>

      {confirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-md mx-4 p-6 text-center border border-gray-200 dark:border-gray-700">
            {!isDeleting ? (
              <>
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-yellow-100 dark:bg-yellow-900/30 mb-4">
                  ⚠️
                </div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  Are you sure?
                </h2>
                <p className="text-gray-500 dark:text-gray-400">
                  This action cannot be undone.
                </p>
              </>
            ) : (
              <>
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-700 mb-4">
                  <svg className="animate-spin h-6 w-6 text-gray-600 dark:text-gray-300" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  Deleting...
                </h2>
              </>
            )}

            <div className="mt-6 flex justify-center space-x-4">
              {!isDeleting && (
                <>
                  <button onClick={handleDelete} className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-semibold transition">
                    Yes, Delete
                  </button>
                  <button onClick={() => setConfirm(false)} className="bg-gray-300 hover:bg-gray-400 text-gray-700 px-4 py-2 rounded-lg font-semibold transition">
                    Cancel
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
