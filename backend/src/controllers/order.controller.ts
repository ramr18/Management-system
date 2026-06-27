import { Request, Response } from 'express';
import { PrismaClient, StockType, OrderStatus } from '@prisma/client';

const prisma = new PrismaClient();

export const createOrder = async (req: Request, res: Response) => {
  try {
    const { items } = req.body;

    for (const item of items) {
      const product = await prisma.product.findUnique({
        where: { id: item.productId }
      });

      if (!product) {
        return res.status(404).json({ error: `Product ${item.productId} not found` });
      }

      if (product.stock < item.quantity) {
        return res.status(400).json({ error: `Insufficient stock for product ${product.name}` });
      }
    }

    const orderNumber = `ORD-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

    return await prisma.$transaction(async (tx) => {
      let totalAmount = 0;

      const order = await tx.order.create({
        data: {
          orderNumber,
          status: OrderStatus.PENDING,
          totalAmount: 0,
          orderItems: {
            create: items.map((item: { productId: number; quantity: number }) => ({
              productId: item.productId,
              quantity: item.quantity,
              price: 0
            }))
          }
        },
        include: { orderItems: true }
      });

      for (const item of items) {
        const product = await tx.product.findUnique({
          where: { id: item.productId }
        });

        if (product) {
          const itemTotal = Number(product.price) * item.quantity;
          totalAmount += itemTotal;

          await tx.product.update({
            where: { id: item.productId },
            data: { stock: { decrement: item.quantity } }
          });

          await tx.stockHistory.create({
            data: {
              productId: item.productId,
              quantity: item.quantity,
              type: StockType.DEDUCTION,
              note: `Order #${orderNumber}`,
              reference: orderNumber
            }
          });

          await tx.orderItem.updateMany({
            where: { orderId: order.id, productId: item.productId },
            data: { price: product.price }
          });
        }
      }

      const updatedOrder = await tx.order.update({
        where: { id: order.id },
        data: { totalAmount },
        include: { orderItems: { include: { product: true } } }
      });

      return res.status(201).json(updatedOrder);
    });
  } catch (error) {
    res.status(500).json({ error: 'Error creating order' });
  }
};

export const getOrders = async (req: Request, res: Response) => {
  try {
    const orders = await prisma.order.findMany({
      include: { orderItems: { include: { product: true } } },
      orderBy: { createdAt: 'desc' }
    });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: 'Error fetching orders' });
  }
};

export const getOrderById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const order = await prisma.order.findUnique({
      where: { id: parseInt(id as string) },
      include: { orderItems: { include: { product: true } } }
    });

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    res.json(order);
  } catch (error) {
    res.status(500).json({ error: 'Error fetching order' });
  }
};

export const updateOrderStatus = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const order = await prisma.order.update({
      where: { id: parseInt(id as string) },
      data: { status }
    });

    res.json(order);
  } catch (error) {
    res.status(500).json({ error: 'Error updating order status' });
  }
};