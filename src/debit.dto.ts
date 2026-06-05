import { IsInt, Min } from 'class-validator';

export class DebitDto {
  @IsInt()
  @Min(1)
  amount: number;
}
