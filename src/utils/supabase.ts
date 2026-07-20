/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { createClient } from '@supabase/supabase-js';

// Fallback to the provided credentials if env vars are not set
const SUPABASE_URL = (import.meta as any).env?.VITE_SUPABASE_URL || 'https://uwioggbntgpzcxnrkwwm.supabase.co';
const SUPABASE_ANON_KEY = (import.meta as any).env?.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InV3aW9nZ2JudGdwemN4bnJrd3dtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODQzNzE3MjIsImV4cCI6MjA5OTk0NzcyMn0.IJ0kNh5fE7X7yQTUEvrhOy_H4c4biKfnG4D374hsqWs';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

interface OrderData {
  name: string;
  email: string;
  address: string;
  city: string;
  country: string;
  total: number;
  items: Array<{
    id: string;
    name: string;
    price: number;
    size: string;
    color: string;
    quantity: number;
    image: string;
  }>;
}

/**
 * Inserts a customer order/reservation into the 'reservations' table.
 * If the table doesn't exist, it falls back gracefully with a console warning.
 */
export async function createReservation(order: OrderData) {
  try {
    const { data, error } = await supabase
      .from('reservations')
      .insert([
        {
          name: order.name,
          email: order.email,
          address: order.address,
          city: order.city,
          country: order.country,
          total_price: order.total,
          items: order.items,
          created_at: new Date().toISOString(),
        }
      ])
      .select();

    if (error) {
      console.warn('Supabase insertion error (table may not exist or RLS rules configured):', error);
      // Return false to signify it fell back, but do not throw to avoid crashing
      return { success: false, error };
    }

    console.log('Reservation successfully recorded in Supabase:', data);
    return { success: true, data };
  } catch (err) {
    console.error('Failed to submit reservation to Supabase:', err);
    return { success: false, error: err };
  }
}

/**
 * Inserts a newsletter subscriber into the 'subscribers' table.
 * If the table doesn't exist, it falls back gracefully with a console warning.
 */
export async function addSubscriber(email: string) {
  try {
    const { data, error } = await supabase
      .from('subscribers')
      .insert([
        {
          email,
          created_at: new Date().toISOString(),
        }
      ])
      .select();

    if (error) {
      console.warn('Supabase subscription error (table may not exist or RLS rules configured):', error);
      return { success: false, error };
    }

    console.log('Subscriber successfully recorded in Supabase:', data);
    return { success: true, data };
  } catch (err) {
    console.error('Failed to submit subscription to Supabase:', err);
    return { success: false, error: err };
  }
}
