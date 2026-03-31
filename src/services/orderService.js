import {
  doc,
  setDoc,
  getDoc,
  getDocs,
  updateDoc,
  collection,
  query,
  where,
  orderBy,
  limit
} from 'firebase/firestore';
import { db } from '../firebase';

export class OrderService {
  // Create a new order
  async createOrder(userId, orderData) {
    try {
      const orderId = `order_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      const orderRef = doc(db, 'orders', orderId);

      const order = {
        id: orderId,
        userId: userId,
        ...orderData,
        status: 'pending',
        statusHistory: [{
          status: 'pending',
          timestamp: new Date(),
          message: 'Order placed successfully'
        }],
        createdAt: new Date(),
        updatedAt: new Date()
      };

      await setDoc(orderRef, order);
      return order;
    } catch (error) {
      console.error('Error creating order:', error);
      throw error;
    }
  }

  // Get order by ID
  async getOrder(orderId) {
    try {
      const orderRef = doc(db, 'orders', orderId);
      const orderSnap = await getDoc(orderRef);

      if (orderSnap.exists()) {
        return { id: orderSnap.id, ...orderSnap.data() };
      } else {
        throw new Error('Order not found');
      }
    } catch (error) {
      console.error('Error getting order:', error);
      throw error;
    }
  }

  // Get user's orders
  async getUserOrders(userId, limitCount = 50) {
    try {
      const ordersRef = collection(db, 'orders');
      const q = query(
        ordersRef,
        where('userId', '==', userId),
        orderBy('createdAt', 'desc'),
        limit(limitCount)
      );

      const querySnapshot = await getDocs(q);
      const orders = [];

      querySnapshot.forEach((doc) => {
        orders.push({ id: doc.id, ...doc.data() });
      });

      return orders;
    } catch (error) {
      console.error('Error getting user orders:', error);
      throw error;
    }
  }

  // Update order status
  async updateOrderStatus(orderId, newStatus, message = '') {
    try {
      const orderRef = doc(db, 'orders', orderId);
      const orderSnap = await getDoc(orderRef);

      if (!orderSnap.exists()) {
        throw new Error('Order not found');
      }

      const currentOrder = orderSnap.data();
      const statusUpdate = {
        status: newStatus,
        updatedAt: new Date(),
        statusHistory: [
          ...currentOrder.statusHistory,
          {
            status: newStatus,
            timestamp: new Date(),
            message: message || this.getStatusMessage(newStatus)
          }
        ]
      };

      await updateDoc(orderRef, statusUpdate);
      return { id: orderId, ...currentOrder, ...statusUpdate };
    } catch (error) {
      console.error('Error updating order status:', error);
      throw error;
    }
  }

  // Get status message for updates
  getStatusMessage(status) {
    const messages = {
      pending: 'Order is being processed',
      confirmed: 'Order has been confirmed',
      processing: 'Order is being prepared',
      shipped: 'Order has been shipped',
      delivered: 'Order has been delivered',
      cancelled: 'Order has been cancelled'
    };
    return messages[status] || 'Order status updated';
  }

  // Get tracking information for an order
  async getOrderTracking(orderId) {
    try {
      const order = await this.getOrder(orderId);
      return {
        orderId: order.id,
        status: order.status,
        statusHistory: order.statusHistory,
        estimatedDelivery: order.estimatedDelivery,
        trackingNumber: order.trackingNumber,
        carrier: order.carrier
      };
    } catch (error) {
      console.error('Error getting order tracking:', error);
      throw error;
    }
  }

  // Cancel order (if still pending)
  async cancelOrder(orderId, reason = '') {
    try {
      const order = await this.getOrder(orderId);

      if (order.status !== 'pending') {
        throw new Error('Order cannot be cancelled at this stage');
      }

      return await this.updateOrderStatus(orderId, 'cancelled', `Order cancelled: ${reason}`);
    } catch (error) {
      console.error('Error cancelling order:', error);
      throw error;
    }
  }
}

export const orderService = new OrderService();

export default orderService;