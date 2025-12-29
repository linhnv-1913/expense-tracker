import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ForbiddenException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTransactionDto } from './dto/create-transaction.dto';
import { UpdateTransactionDto } from './dto/update-transaction.dto';
import { QueryTransactionDto } from './dto/query-transaction.dto';

@Injectable()
export class TransactionsService {
  constructor(private prisma: PrismaService) {}

  async create(userId: string, createTransactionDto: CreateTransactionDto) {
    const { categoryId, type, date, amount, note } = createTransactionDto;

    console.log('[TransactionService] Creating transaction:', {
      userId,
      type,
      amount,
      categoryId,
      date,
      note,
    });

    // T031: Validate category exists và type matches
    const category = await this.prisma.category.findUnique({
      where: { id: categoryId },
    });

    if (!category) {
      throw new NotFoundException('Danh mục không tồn tại');
    }

    if (category.type !== type) {
      throw new BadRequestException(
        `Loại giao dịch (${type}) không khớp với loại danh mục (${category.type})`,
      );
    }

    // T032: Validate date không được future
    const transactionDate = new Date(date);
    const now = new Date();
    if (transactionDate > now) {
      throw new BadRequestException(
        'Ngày giao dịch không được là ngày tương lai',
      );
    }

    // Create transaction
    const transaction = await this.prisma.transaction.create({
      data: {
        type,
        amount,
        date: transactionDate,
        categoryId,
        userId,
        ...(note && { note }),
      },
      include: {
        category: true,
      },
    });

    console.log(
      '[TransactionService] Transaction created successfully:',
      transaction.id,
    );
    return transaction;
  }

  async findRecent(userId: string, limit: number = 5) {
    return this.prisma.transaction.findMany({
      where: { userId },
      take: limit,
      orderBy: { date: 'desc' },
      select: {
        id: true,
        type: true,
        amount: true,
        date: true,
        note: true,
        createdAt: true,
        category: {
          select: {
            id: true,
            name: true,
            icon: true,
            color: true,
            type: true,
          },
        },
      },
    });
  }

  // T069: Find one transaction by ID
  async findOne(id: string, userId: string) {
    const transaction = await this.prisma.transaction.findUnique({
      where: { id },
      include: {
        category: true,
      },
    });

    if (!transaction) {
      throw new NotFoundException('Giao dịch không tồn tại');
    }

    // T075: Authorization check - user chỉ có thể xem own transactions
    if (transaction.userId !== userId) {
      throw new ForbiddenException('Bạn không có quyền truy cập giao dịch này');
    }

    return transaction;
  }

  // T070: Update transaction với validation
  async update(
    id: string,
    userId: string,
    updateTransactionDto: UpdateTransactionDto,
  ) {
    // Check transaction exists và belongs to user
    const existingTransaction = await this.findOne(id, userId);

    const { categoryId, type, date, amount } = updateTransactionDto;

    // Validate category nếu có thay đổi
    if (categoryId) {
      const category = await this.prisma.category.findUnique({
        where: { id: categoryId },
      });

      if (!category) {
        throw new NotFoundException('Danh mục không tồn tại');
      }

      // Validate type matches nếu có thay đổi type hoặc category
      const newType = type || existingTransaction.type;
      if (category.type !== newType) {
        throw new BadRequestException(
          `Loại giao dịch (${newType}) không khớp với loại danh mục (${category.type})`,
        );
      }
    }

    // Validate date không được future
    if (date) {
      const transactionDate = new Date(date);
      const now = new Date();
      if (transactionDate > now) {
        throw new BadRequestException(
          'Ngày giao dịch không được là ngày tương lai',
        );
      }
    }

    // Update transaction
    return this.prisma.transaction.update({
      where: { id },
      data: {
        ...(type && { type }),
        ...(amount !== undefined && { amount }),
        ...(date && { date: new Date(date) }),
        ...(categoryId && { categoryId }),
        ...(updateTransactionDto.note !== undefined && {
          note: updateTransactionDto.note,
        }),
      },
      include: {
        category: true,
      },
    });
  }

  // T071: Remove (soft delete) transaction
  async remove(id: string, userId: string) {
    // T075: Check transaction exists và belongs to user
    await this.findOne(id, userId);

    // Hard delete - có thể thay bằng soft delete nếu cần
    return this.prisma.transaction.delete({
      where: { id },
    });
  }

  // T086: Find all transactions với filtering, pagination, và sorting
  async findAll(userId: string, query: QueryTransactionDto) {
    const {
      startDate,
      endDate,
      type,
      categoryId,
      page = 1,
      limit = 20,
      sortBy = 'date',
      sortOrder = 'desc',
      search,
    } = query;

    // Build where clause
    const where: any = {
      userId,
    };

    // T086: Date range filtering
    if (startDate || endDate) {
      where.date = {};
      if (startDate) {
        where.date.gte = new Date(startDate);
      }
      if (endDate) {
        where.date.lte = new Date(endDate);
      }
    }

    // Type filtering
    if (type) {
      where.type = type;
    }

    // Category filtering
    if (categoryId) {
      where.categoryId = categoryId;
    }

    // T102, T103: Search trong note và category.name (case-insensitive)
    if (search) {
      where.OR = [
        {
          note: {
            contains: search,
            mode: 'insensitive',
          },
        },
        {
          category: {
            name: {
              contains: search,
              mode: 'insensitive',
            },
          },
        },
      ];
    }

    // T088: Pagination
    const skip = (page - 1) * limit;

    // T089: Sorting - validate sortBy field
    const allowedSortFields = ['date', 'amount', 'createdAt'];
    const orderByField = allowedSortFields.includes(sortBy) ? sortBy : 'date';

    // Execute queries in parallel
    const [transactions, total] = await Promise.all([
      this.prisma.transaction.findMany({
        where,
        skip,
        take: limit,
        orderBy: {
          [orderByField]: sortOrder,
        },
        include: {
          category: {
            select: {
              id: true,
              name: true,
              icon: true,
              color: true,
              type: true,
            },
          },
        },
      }),
      this.prisma.transaction.count({ where }),
    ]);

    // T090: Return pagination metadata
    const totalPages = Math.ceil(total / limit);

    return {
      data: transactions,
      meta: {
        total,
        page,
        limit,
        totalPages,
      },
    };
  }
}
