import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const getDashboardStats = async (req: Request, res: Response) => {
  try {
    const totalProducts = await prisma.product.count();
    const totalOrders = await prisma.order.count();
    const totalUsers = await prisma.user.count();

    const lowStockProducts = await prisma.product.findMany({
      where: { stock: { lt: 10 } },
      select: { id: true, name: true, sku: true, stock: true }
    });

    const recentOrders = await prisma.order.findMany({
      take: 5,
      orderBy: { createdAt: 'desc' },
      include: { orderItems: { include: { product: true } } }
    });

    const totalStockValue = await prisma.product.aggregate({
      _sum: { stock: true }
    });

    const totalRevenue = await prisma.order.aggregate({
      where: { status: { not: 'CANCELLED' } },
      _sum: { totalAmount: true }
    });

    res.json({
      totalProducts,
      totalOrders,
      totalUsers,
      lowStockProducts,
      recentOrders,
      totalStockUnits: totalStockValue._sum.stock || 0,
      totalRevenue: totalRevenue._sum.totalAmount || 0
    });
  } catch (error) {
    res.status(500).json({ error: 'Error fetching dashboard stats' });
  }
};