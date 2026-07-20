/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Search, RefreshCw, Trash2, Calendar, Mail, FileText, DollarSign, Users, ExternalLink } from 'lucide-react';
import { supabase } from '../utils/supabase';

interface AdminDashboardModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUserEmail: string;
}

export default function AdminDashboardModal({ isOpen, onClose, currentUserEmail }: AdminDashboardModalProps) {
  const [activeTab, setActiveTab] = useState<'reservations' | 'subscribers'>('reservations');
  const [reservations, setReservations] = useState<any[]>([]);
  const [subscribers, setSubscribers] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Check if the current user is authorized as admin
  const isAdmin = currentUserEmail.toLowerCase() === 'abbasit78t@gmail.com';

  useEffect(() => {
    if (isOpen && isAdmin) {
      fetchData();
    }
  }, [isOpen, activeTab]);

  const fetchData = async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      if (activeTab === 'reservations') {
        const { data, error } = await supabase
          .from('reservations')
          .select('*')
          .order('created_at', { ascending: false });

        if (error) throw error;
        setReservations(data || []);
      } else {
        const { data, error } = await supabase
          .from('subscribers')
          .select('*')
          .order('created_at', { ascending: false });

        if (error) throw error;
        setSubscribers(data || []);
      }
    } catch (err: any) {
      console.error('Error fetching admin data:', err);
      setErrorMsg(err.message || 'Error fetching data from Supabase. Ensure table and policies exist.');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteReservation = async (id: string) => {
    if (!window.confirm('Are you sure you want to remove this reservation?')) return;
    setActionLoading(id);
    try {
      const { error } = await supabase
        .from('reservations')
        .delete()
        .eq('id', id);

      if (error) throw error;
      setReservations((prev) => prev.filter((r) => r.id !== id));
    } catch (err: any) {
      console.error('Error deleting reservation:', err);
      alert('Failed to delete reservation: ' + err.message);
    } finally {
      setActionLoading(null);
    }
  };

  const handleDeleteSubscriber = async (id: string) => {
    if (!window.confirm('Are you sure you want to remove this subscriber?')) return;
    setActionLoading(id);
    try {
      const { error } = await supabase
        .from('subscribers')
        .delete()
        .eq('id', id);

      if (error) throw error;
      setSubscribers((prev) => prev.filter((s) => s.id !== id));
    } catch (err: any) {
      console.error('Error deleting subscriber:', err);
      alert('Failed to delete subscriber: ' + err.message);
    } finally {
      setActionLoading(null);
    }
  };

  if (!isOpen) return null;

  // Render Access Denied for unauthorized emails
  if (!isAdmin) {
    return (
      <AnimatePresence>
        <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="w-full max-w-md bg-neutral-950 border border-red-900/50 p-8 rounded-3xl text-center"
          >
            <h2 className="text-xl font-serif text-red-400 tracking-wide mb-2">Access Restrained</h2>
            <p className="text-xs text-zinc-500 tracking-widest uppercase mb-6 font-mono">
              Role: Restricted Client (Guest)
            </p>
            <p className="text-sm text-zinc-300 font-light leading-relaxed mb-6">
              This private portal requires credential clearance. Only <strong className="text-white font-semibold">abbasit78t@gmail.com</strong> can inspect archival customer databases.
            </p>
            <button
              onClick={onClose}
              className="bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white hover:border-zinc-500 py-3 px-6 rounded-full text-xs tracking-widest font-mono transition-colors"
            >
              RETURN TO ATELIER
            </button>
          </motion.div>
        </div>
      </AnimatePresence>
    );
  }

  // Filter lists based on query
  const filteredReservations = reservations.filter((r) => {
    const query = searchQuery.toLowerCase();
    return (
      r.name?.toLowerCase().includes(query) ||
      r.email?.toLowerCase().includes(query) ||
      r.city?.toLowerCase().includes(query) ||
      r.country?.toLowerCase().includes(query)
    );
  });

  const filteredSubscribers = subscribers.filter((s) =>
    s.email?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalSales = reservations.reduce((acc, curr) => acc + (Number(curr.total_price) || 0), 0);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/95 backdrop-blur-md"
          id="admin-dashboard-backdrop"
        />

        {/* Modal Main Panel */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.98, y: 20 }}
          className="relative w-full max-w-5xl h-[85vh] bg-neutral-950 border border-neutral-900 rounded-3xl flex flex-col shadow-2xl z-10 overflow-hidden"
          id="admin-dashboard-window"
        >
          {/* Top light bar */}
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-gold-600/30 via-gold-400 to-gold-600/30" />

          {/* Header */}
          <div className="p-6 md:p-8 border-b border-neutral-900 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-gold-400 animate-pulse" />
                <span className="text-[10px] font-mono tracking-[0.4em] text-gold-400 uppercase">
                  SECURE CONTROL PORTAL
                </span>
              </div>
              <h1 className="text-2xl md:text-3xl font-serif text-white tracking-wide mt-1.5">
                Atelier Admin Console
              </h1>
              <p className="text-xs text-zinc-500 font-light mt-0.5">
                Authenticated as: <strong className="text-zinc-300 font-medium">{currentUserEmail}</strong>
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={fetchData}
                disabled={loading}
                className="w-10 h-10 border border-neutral-800 hover:border-zinc-500 rounded-full flex items-center justify-center text-zinc-400 hover:text-white transition-all bg-neutral-900/50"
                title="Refresh Database"
                id="admin-refresh-btn"
              >
                <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
              </button>
              <button
                onClick={onClose}
                className="w-10 h-10 border border-neutral-800 hover:border-zinc-500 rounded-full flex items-center justify-center text-zinc-500 hover:text-white transition-all"
                id="admin-close-btn"
              >
                <X size={16} />
              </button>
            </div>
          </div>

          {/* Summary Metric Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 border-b border-neutral-900 bg-neutral-900/10">
            <div className="p-6 border-r border-neutral-900 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-gold-950/20 border border-gold-900/30 flex items-center justify-center text-gold-400">
                <DollarSign size={20} />
              </div>
              <div>
                <span className="text-[10px] font-mono tracking-widest text-zinc-500 uppercase">Total Volume</span>
                <h3 className="text-xl font-serif text-white mt-0.5">
                  ${totalSales.toLocaleString()}
                </h3>
              </div>
            </div>

            <div className="p-6 border-r border-neutral-900 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-white">
                <FileText size={20} />
              </div>
              <div>
                <span className="text-[10px] font-mono tracking-widest text-zinc-500 uppercase">Total Orders</span>
                <h3 className="text-xl font-serif text-white mt-0.5">
                  {reservations.length} items
                </h3>
              </div>
            </div>

            <div className="p-6 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-white">
                <Users size={20} />
              </div>
              <div>
                <span className="text-[10px] font-mono tracking-widest text-zinc-500 uppercase">Subscribers</span>
                <h3 className="text-xl font-serif text-white mt-0.5">
                  {subscribers.length} profiles
                </h3>
              </div>
            </div>
          </div>

          {/* Subheader Filters & Tab Switches */}
          <div className="p-6 border-b border-neutral-900 flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* Tabs */}
            <div className="flex border border-neutral-800 rounded-full p-1 bg-neutral-900/20 w-full sm:w-auto">
              <button
                onClick={() => {
                  setActiveTab('reservations');
                  setSearchQuery('');
                }}
                className={`flex-1 sm:flex-none px-6 py-2 rounded-full text-[10px] font-mono tracking-widest uppercase transition-all duration-300 ${
                  activeTab === 'reservations'
                    ? 'bg-white text-black font-semibold'
                    : 'text-zinc-400 hover:text-white'
                }`}
                id="admin-tab-reservations"
              >
                Reservations ({reservations.length})
              </button>
              <button
                onClick={() => {
                  setActiveTab('subscribers');
                  setSearchQuery('');
                }}
                className={`flex-1 sm:flex-none px-6 py-2 rounded-full text-[10px] font-mono tracking-widest uppercase transition-all duration-300 ${
                  activeTab === 'subscribers'
                    ? 'bg-white text-black font-semibold'
                    : 'text-zinc-400 hover:text-white'
                }`}
                id="admin-tab-subscribers"
              >
                Subscribers ({subscribers.length})
              </button>
            </div>

            {/* Search Input */}
            <div className="relative w-full sm:max-w-xs">
              <Search size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600" />
              <input
                type="text"
                placeholder={`Search ${activeTab}...`}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-neutral-900/40 border border-neutral-800 focus:border-gold-400/50 rounded-full py-2.5 pl-11 pr-4 text-xs text-white placeholder-zinc-600 tracking-wider focus:outline-none transition-colors"
                id="admin-search-input"
              />
            </div>
          </div>

          {/* Main Dashboard List Display */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4" id="admin-main-scroller">
            {errorMsg && (
              <div className="p-5 border border-red-900 bg-red-950/20 rounded-2xl text-red-200 text-xs flex flex-col gap-2">
                <p>{errorMsg}</p>
                <p className="text-zinc-500 font-mono text-[10px]">
                  Ensure your tables are setup by running the SQL code in the Supabase SQL editor.
                </p>
              </div>
            )}

            {loading ? (
              <div className="h-48 flex items-center justify-center">
                <span className="w-8 h-8 border-2 border-gold-400 border-t-transparent rounded-full animate-spin" />
              </div>
            ) : activeTab === 'reservations' ? (
              filteredReservations.length === 0 ? (
                <div className="h-48 flex flex-col items-center justify-center text-center">
                  <p className="text-sm text-zinc-500 font-light mb-1">No reservations found.</p>
                  <p className="text-[10px] text-zinc-600 font-mono tracking-widest uppercase">
                    {searchQuery ? 'Adjust search keyword' : 'Couture bookings list is empty'}
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredReservations.map((res) => (
                    <div
                      key={res.id}
                      className="bg-neutral-900/20 border border-neutral-900 rounded-2xl p-5 md:p-6 hover:border-neutral-800 transition-all flex flex-col md:flex-row justify-between gap-6"
                    >
                      {/* Left: Client info and Delivery details */}
                      <div className="space-y-3 max-w-xl">
                        <div className="flex flex-wrap items-center gap-3">
                          <h4 className="text-sm text-white font-serif tracking-wide">
                            {res.name}
                          </h4>
                          <span className="text-[9px] font-mono tracking-widest text-zinc-500 bg-neutral-900 px-2.5 py-1 rounded-full border border-neutral-800">
                            ID: {res.id?.slice(0, 8)}...
                          </span>
                          <span className="text-[9px] font-mono tracking-widest text-gold-400 bg-gold-950/20 px-2.5 py-1 rounded-full border border-gold-900/30 flex items-center gap-1">
                            <DollarSign size={10} />
                            {res.total_price}
                          </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-xs text-zinc-400 font-light">
                          <div className="flex items-center gap-2">
                            <Mail size={12} className="text-zinc-600 shrink-0" />
                            <span className="truncate">{res.email}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Calendar size={12} className="text-zinc-600 shrink-0" />
                            <span>{res.created_at ? new Date(res.created_at).toLocaleDateString() : 'N/A'}</span>
                          </div>
                          <div className="sm:col-span-2 flex items-start gap-2 mt-1">
                            <span className="text-[10px] font-mono text-zinc-500 uppercase shrink-0 mt-0.5">ADDR:</span>
                            <span>
                              {res.address}, {res.city}, {res.country}
                            </span>
                          </div>
                        </div>

                        {/* Order Items Breakdown */}
                        {res.items && Array.isArray(res.items) && (
                          <div className="mt-4 pt-4 border-t border-neutral-900 space-y-2">
                            <span className="text-[9px] font-mono tracking-widest text-zinc-500 uppercase block">
                              Reserved Archive Pieces:
                            </span>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              {res.items.map((item: any, i: number) => (
                                <div key={i} className="flex items-center gap-3 bg-neutral-950 p-2.5 rounded-xl border border-neutral-900">
                                  {item.image && (
                                    <img
                                      src={item.image}
                                      alt={item.name}
                                      referrerPolicy="no-referrer"
                                      className="w-10 h-12 object-cover rounded bg-neutral-900 shrink-0"
                                    />
                                  )}
                                  <div className="min-w-0 flex-1">
                                    <p className="text-[11px] text-zinc-200 font-serif truncate leading-tight">
                                      {item.name}
                                    </p>
                                    <p className="text-[9px] font-mono text-zinc-500 mt-0.5">
                                      Size: {item.size} ⎯ Qty: {item.quantity}
                                    </p>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Right: Actions */}
                      <div className="md:self-start flex md:flex-col items-end justify-between gap-4 h-full">
                        <button
                          onClick={() => handleDeleteReservation(res.id)}
                          disabled={actionLoading === res.id}
                          className="p-3 border border-neutral-900 hover:border-red-900/50 hover:bg-red-950/20 text-zinc-500 hover:text-red-400 rounded-xl transition-all"
                          title="Cancel Reservation"
                        >
                          {actionLoading === res.id ? (
                            <span className="w-4 h-4 border-2 border-red-400 border-t-transparent rounded-full animate-spin" />
                          ) : (
                            <Trash2 size={14} />
                          )}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )
            ) : (
              /* Subscribers Tab */
              filteredSubscribers.length === 0 ? (
                <div className="h-48 flex flex-col items-center justify-center text-center">
                  <p className="text-sm text-zinc-500 font-light mb-1">No subscribers found.</p>
                  <p className="text-[10px] text-zinc-600 font-mono tracking-widest uppercase">
                    {searchQuery ? 'Adjust search query' : 'Atelier newsletter pool is empty'}
                  </p>
                </div>
              ) : (
                <div className="border border-neutral-900 rounded-2xl overflow-hidden bg-neutral-900/5">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-neutral-900 bg-neutral-900/20 text-[9px] font-mono tracking-widest text-zinc-500 uppercase">
                        <th className="p-4 pl-6">Profile Email</th>
                        <th className="p-4">Subscribed Date</th>
                        <th className="p-4 pr-6 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="text-xs text-zinc-300 font-light divide-y divide-neutral-900">
                      {filteredSubscribers.map((sub) => (
                        <tr key={sub.id} className="hover:bg-neutral-900/10">
                          <td className="p-4 pl-6 font-mono text-white">
                            {sub.email}
                          </td>
                          <td className="p-4 text-zinc-400">
                            {sub.created_at ? new Date(sub.created_at).toLocaleString() : 'N/A'}
                          </td>
                          <td className="p-4 pr-6 text-right">
                            <button
                              onClick={() => handleDeleteSubscriber(sub.id)}
                              disabled={actionLoading === sub.id}
                              className="p-2 border border-neutral-900 hover:border-red-950 hover:bg-red-950/10 text-zinc-500 hover:text-red-400 rounded-lg transition-all"
                            >
                              {actionLoading === sub.id ? (
                                <span className="w-3 h-3 border border-red-400 border-t-transparent rounded-full animate-spin" />
                              ) : (
                                <Trash2 size={13} />
                              )}
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
