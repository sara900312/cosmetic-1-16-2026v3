import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useSupabase } from '@/contexts/SupabaseContext';
import { fetchUserOrdersWithItems, getUserOrdersStatistics } from '@/lib/userOrdersService';

/**
 * Custom hook for fetching and managing user orders
 * Automatically fetches orders when user is authenticated
 * @returns {Object} Object with orders, loading state, error state, and refetch function
 */
export const useUserOrders = () => {
  const { user } = useAuth();
  const { supabase } = useSupabase();
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [stats, setStats] = useState(null);

  const fetchOrders = useCallback(async () => {
    if (!user) {
      setOrders([]);
      setStats(null);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const userOrders = await fetchUserOrdersWithItems(supabase, user.id);
      setOrders(userOrders);

      // Fetch statistics
      const orderStats = await getUserOrdersStatistics(supabase, user.id);
      setStats(orderStats);
    } catch (err) {
      console.error('Error fetching user orders:', err);
      setError(err.message || 'Failed to fetch orders');
      setOrders([]);
    } finally {
      setIsLoading(false);
    }
  }, [user, supabase]);

  // Fetch orders when user changes
  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  return {
    orders,
    isLoading,
    error,
    stats,
    refetch: fetchOrders,
  };
};

/**
 * Custom hook for fetching a single user order
 * @param {string} orderId - The order ID to fetch
 * @returns {Object} Object with order, loading state, error state, and refetch function
 */
export const useUserOrder = (orderId) => {
  const { user } = useAuth();
  const { supabase } = useSupabase();
  const [order, setOrder] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchOrder = useCallback(async () => {
    if (!user || !orderId) {
      setOrder(null);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const { fetchUserOrderById } = await import('@/lib/userOrdersService');
      const userOrder = await fetchUserOrderById(supabase, user.id, orderId);
      setOrder(userOrder);
    } catch (err) {
      console.error('Error fetching user order:', err);
      setError(err.message || 'Failed to fetch order');
      setOrder(null);
    } finally {
      setIsLoading(false);
    }
  }, [user, orderId, supabase]);

  useEffect(() => {
    fetchOrder();
  }, [fetchOrder]);

  return {
    order,
    isLoading,
    error,
    refetch: fetchOrder,
  };
};
