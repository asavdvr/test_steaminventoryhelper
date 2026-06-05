import { Body, Controller, Param, ParseIntPipe, Post } from '@nestjs/common';
import { DebitDto } from './debit.dto';
import { PaymentsService } from './payments.service';

@Controller('users')
export class PaymentsController {
  constructor(private payments: PaymentsService) {}

  @Post(':id/debit')
  debit(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: DebitDto,
  ) {
    return this.payments.debit(id, dto.amount);
  }
}
