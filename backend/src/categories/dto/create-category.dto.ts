import {
  IsString,
  IsEnum,
  IsHexColor,
  MinLength,
  MaxLength,
} from 'class-validator';
import { TransactionType } from '@prisma/client';

export class CreateCategoryDto {
  @IsString()
  @MinLength(1)
  @MaxLength(50)
  name: string;

  @IsString()
  @MinLength(1)
  @MaxLength(10)
  icon: string;

  @IsHexColor()
  color: string;

  @IsEnum(TransactionType)
  type: TransactionType;
}
