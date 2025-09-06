import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class ProductsService {
  constructor(private prisma: PrismaService) {}

  async findAll(filters: { gender?: string; category?: string; search?: string }) {
    const where: any = {};
    if (filters.gender) where.gender = filters.gender.toUpperCase();
    if (filters.category) where.category = { code: filters.category };
    if (filters.search) where.OR = [{ title: { contains: filters.search, mode: 'insensitive' } }];
    return this.prisma.product.findMany({
      where,
      include: { images: true, variants: true, category: true }
    });
  }

  async findOne(id: string) {
    return this.prisma.product.findUnique({
      where: { id },
      include: { images: true, variants: true, category: true }
    });
  }

  async create(data: any) {
    return this.prisma.product.create({ data });
  }

  async update(slug: string, data: any) {
    return this.prisma.product.update({ where: { slug }, data });
  }

  async remove(id: string) {
  return this.prisma.product.delete({ where: { id } });
  }
}
