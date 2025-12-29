import {
  IsEnum,
  IsNumber,
  IsString,
  IsOptional,
  IsDateString,
  Min,
  MaxLength,
} from 'class-validator';
import { TransactionType } from '@prisma/client';

export class CreateTransactionDto {
  @IsEnum(TransactionType, {
    message: 'Loại giao dịch phải là INCOME hoặc EXPENSE',
  })
  type: TransactionType;

  @IsNumber({}, { message: 'Số tiền phải là số' })
  @Min(0.01, { message: 'Số tiền phải lớn hơn 0' })
  amount: number;

  @IsDateString({}, { message: 'Ngày không hợp lệ' })
  date: string;

  @IsString({ message: 'CategoryId phải là string' })
  categoryId: string;

  @IsOptional()
  @IsString({ message: 'Ghi chú phải là string' })
  @MaxLength(500, { message: 'Ghi chú tối đa 500 ký tự' })
  note?: string;
}
