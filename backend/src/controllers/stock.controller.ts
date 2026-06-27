import { Request, Response } from 'express';
import { PrismaClient, StockType } from '@prisma/client';

const prisma = new PrismaClient();

export const addStock = async (req: Request, res: Response) => {
  try {
    return await prisma.$transaction(async (prisma) => {
      const { productId, quantity, note } = req.body;

      if (quantity <= 0) {
        return res.status(400).json({ error: 'Quantity must be positive' });
      }

      const product = await prisma.product.update({
        where: { id: productId },
        data: { stock: { increment: quantity } }
      });

      await prisma.stockHistory.create({
        data: {
          productId,
          quantity,
          type: StockType.ADDITION,
          note: note || `Added ${quantity} units to stock`,
          reference: `ADD-${Date.now()}`
        }
      });

      return res.json({ message: 'Stock added successfully', product });
    });
  } catch (error) {
    res.status(500).json({ error: 'Error adding stock' });
  }
};

export const getStockHistory = async (req: Request, res: Response) => {
  try {
    const { productId } = req.query;

    const where = productId ? { productId: parseInt(productId as string) } : {};

    const history = await prisma.stockHistory.findMany({
      where,
      include: { product: true },
      orderBy: { createdAt: 'desc' }
    });

    res.json(history);
  } catch (error) {
    res.status(500).json({ error: 'Error fetching stock history' });
  }
};

export const adjustStock = async (req: Request, res: Response) => {
  try {
    return await prisma.$transaction(async (prisma) => {
      const { productId, quantity, note } = req.body;

      const product = await prisma.product.findUnique({
        where: { id: productId }
      });

      if (!product) {
        return res.status(404).json({ error: 'Product not found' });
      }

      const newStock = product.stock + quantity;
      if (newStock < 0) {
        return res.status(400).json({ error: 'Stock cannot be negative' });
      }

      const updatedProduct = await prisma.product.update({
        where: { id: productId },
        data: { stock: newStock }
      });

      const stockType = quantity >= 0 ? StockType.ADDITION : StockType.DEDUCTION;

      await prisma.stockHistory.create({
        data: {
          productId,
          quantity: Math.abs(quantity),
          type: stockType,
          note: note || `Adjusted stock by ${quantity}`,
          reference: `ADJ-${Date.now()}`
        }
      });

      return res.json({ message: 'Stock adjusted successfully', product: updatedProduct });
    });
  } catch (error) {
    res.status(500).json({ error: 'Error adjusting stock' });
  }
};