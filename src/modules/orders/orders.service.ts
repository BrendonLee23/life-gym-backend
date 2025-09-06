import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class OrdersService {
  constructor(private prisma: PrismaService) {}

  async createOrder(payload: any) {
    // payload: { customer: { name,email }, address, items: [{ productId, variantId?, qty, unitPriceCents }] }
    const customer = await this.prisma.customer.upsert({
      where: { email: payload.customer.email },
      update: { name: payload.customer.name },
      create: { name: payload.customer.name, email: payload.customer.email }
    });

    const orderNumber = `LG-${Date.now()}`;

    const subtotal = payload.items.reduce((s: number, it: any) => s + it.unitPriceCents * it.quantity, 0);
    const shipping = 0;
    const total = subtotal + shipping;

    const order = await this.prisma.order.create({
      data: {
        orderNumber,
        customerId: customer.id,
        subtotalCents: subtotal,
        shippingCents: shipping,
        totalCents: total,
        items: { create: payload.items.map((it: any) => ({
          productId: it.productId,
          variantId: it.variantId,
          title: it.title,
          quantity: it.quantity,
          unitPriceCents: it.unitPriceCents,
          totalPriceCents: it.unitPriceCents * it.quantity
        })) }
      },
      include: { items: true }
    });

    return order;
  }

  async findById(id: string) {
    return this.prisma.order.findUnique({ where: { id }, include: { items: true, customer: true }});
  }
}
