import { Request, Response } from 'express';
import { PrismaClient, OrderStatus, StockType } from '@prisma/client';

const prisma = new PrismaClient();

export const cancelOrder = async (req: Request, res: Response) => {
  try {
    return await prisma.$transaction(async (prisma) => {
      const { id } = req.params;

      const order = await prisma.order.findUnique({
        where: { id: parseInt(id as string) },
        include: { orderItems: true }
      });

      if (!order) {
        return res.status(404).json({ error: 'Order not found' });
      }

      if (order.status === OrderStatus.CANCELLED) {
        return res.status(400).json({ error: 'Order is already cancelled' });
      }

      for (const item of order.orderItems) {
        await prisma.product.update({
          where: { id: item.productId },
          data: { stock: { increment: item.quantity } }
        });

        await prisma.stockHistory.create({
          data: {
            productId: item.productId,
            quantity: item.quantity,
            type: StockType.ADDITION,
            note: `Order #${order.orderNumber} cancelled`,
            reference: order.orderNumber
          }
        });
      }

      const updatedOrder = await prisma.order.update({
        where: { id: parseInt(id as string) },
        data: { status: OrderStatus.CANCELLED },
        include: { orderItems: { include: { product: true } } }
      });

      return res.json({ message: 'Order cancelled successfully', order: updatedOrder });
    });
  } catch (error) {
    res.status(500).json({ error: 'Error cancelling order' });
  }
};