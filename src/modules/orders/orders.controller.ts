import { Controller, Post, Body, Get, Param } from '@nestjs/common';
import { OrdersService } from './orders.service';

@Controller('orders')
export class OrdersController {
  constructor(private svc: OrdersService) {}

  @Post()
  create(@Body() payload: any) {
    return this.svc.createOrder(payload);
  }

  @Get(':id')
  get(@Param('id') id: string) {
    return this.svc.findById(id);
  }
}
