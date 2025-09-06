import { Controller, Get, Query, Param, Post, Body, Res, Patch, Delete } from '@nestjs/common';
import type { Response } from 'express';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dtos/create-product.dto';
import { UpdateProductDto } from './dtos/update-product.dto';

@Controller('products')
export class ProductsController {
  constructor(private svc: ProductsService) {}

  @Get()
  findAll(@Query() query: Record<string, any>, @Res() res: Response) {
    this.svc.findAll(query).then(data => {
      res.setHeader('Content-Type', 'application/json');
      res.send(JSON.stringify(data, null, 2));
    });
  }

  @Get(':id')
  findOne(@Param('id') id: string, @Res() res: Response) {
    this.svc.findOne(id).then(data => {
      res.setHeader('Content-Type', 'application/json');
      res.send(JSON.stringify(data, null, 2));
    });
  }

  @Post()
  create(@Body() dto: CreateProductDto) {
    return this.svc.create(dto);
  }

  @Patch(':slug')
  update(@Param('slug') slug: string, @Body() dto: UpdateProductDto) {
    return this.svc.update(slug, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.svc.remove(id);
  }
}
