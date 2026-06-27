import { useEffect, useState } from 'react';
import { orderAPI, productAPI } from '../services/api';

interface Order {
  id: number;
  orderNumber: string;
  status: string;
  totalAmount: number;
  createdAt: string;
  orderItems: Array<{
    product: { name: string; sku: string };
    quantity: number;
    price: number;
  }>;
}

interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
}

export default function Orders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [orderItems, setOrderItems] = useState<Array<{ productId: number; quantity: number }>>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
    fetchProducts();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await orderAPI.getOrders();
      setOrders(response.data);
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchProducts = async () => {
    try {
      const response = await productAPI.getProducts();
      setProducts(response.data);
    } catch (error) {
      console.error('Error fetching products:', error);
    }
  };

  const handleAddOrderItem = () => {
    setOrderItems([...orderItems, { productId: 0, quantity: 1 }]);
  };

  const handleUpdateOrderItem = (index: number, field: string, value: number) => {
    const updated = [...orderItems];
    updated[index] = { ...updated[index], [field]: value };
    setOrderItems(updated);
  };

  const handleRemoveOrderItem = (index: number) => {
    setOrderItems(orderItems.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await orderAPI.createOrder({ items: orderItems });
      setShowModal(false);
      setOrderItems([]);
      fetchOrders();
    } catch (error: any) {
      console.error('Error creating order:', error.response?.data || error.message);
    }
  };

  const handleCancelOrder = async (id: number) => {
    if (window.confirm('Are you sure you want to cancel this order?')) {
      try {
        await orderAPI.cancelOrder(id);
        fetchOrders();
      } catch (error) {
        console.error('Error cancelling order:', error);
      }
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1>Orders</h1>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>Create Order</button>
      </div>

      <table className="table">
        <thead>
          <tr>
            <th>Order Number</th>
            <th>Date</th>
            <th>Status</th>
            <th>Total</th>
            <th>Items</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.id}>
              <td>{order.orderNumber}</td>
              <td>{new Date(order.createdAt).toLocaleDateString()}</td>
              <td>{order.status}</td>
              <td>${order.totalAmount}</td>
              <td>{order.orderItems.length} items</td>
              <td>
                {order.status !== 'CANCELLED' && (
                  <button className="btn btn-sm btn-danger" onClick={() => handleCancelOrder(order.id)}>Cancel</button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {showModal && (
        <div className="modal">
          <div className="modal-content" style={{ maxWidth: '600px' }}>
            <h2>Create Order</h2>
            <form onSubmit={handleSubmit}>
              {orderItems.map((item, index) => (
                <div key={index} style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
                  <select
                    value={item.productId}
                    onChange={(e) => handleUpdateOrderItem(index, 'productId', parseInt(e.target.value))}
                    required
                  >
                    <option value={0}>Select Product</option>
                    {products.map((product) => (
                      <option key={product.id} value={product.id}>
                        {product.name} (Stock: {product.stock})
                      </option>
                    ))}
                  </select>
                  <input
                    type="number"
                    placeholder="Quantity"
                    value={item.quantity}
                    onChange={(e) => handleUpdateOrderItem(index, 'quantity', parseInt(e.target.value))}
                    min="1"
                    required
                  />
                  <button type="button" className="btn btn-danger" onClick={() => handleRemoveOrderItem(index)}>Remove</button>
                </div>
              ))}
              <button type="button" className="btn" onClick={handleAddOrderItem}>Add Item</button>
              <br /><br />
              <button type="submit" className="btn btn-primary">Create Order</button>
              <button type="button" className="btn" onClick={() => setShowModal(false)}>Cancel</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}