import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { TransactionType } from '@prisma/client';

type Period = 'today' | 'week' | 'month' | 'all';

export interface SummaryResponse {
  totalBalance: string;
  periodIncome: string;
  periodExpense: string;
  period: Period;
  periodStart: string;
  periodEnd: string;
}

@Injectable()
export class ReportsService {
  constructor(private prisma: PrismaService) {}

  async getSummary(
    userId: string,
    period: Period = 'month',
  ): Promise<SummaryResponse> {
    console.log('[ReportsService] getSummary called:', { userId, period });
    const { periodStart, periodEnd } = this.getPeriodDates(period);
    console.log('[ReportsService] Period dates:', { periodStart, periodEnd });

    // Calculate total balance (all-time)
    const allIncome = await this.prisma.transaction.aggregate({
      where: {
        userId,
        type: TransactionType.INCOME,
      },
      _sum: {
        amount: true,
      },
    });

    console.log('[ReportsService] All-time income:', allIncome);

    const allExpense = await this.prisma.transaction.aggregate({
      where: {
        userId,
        type: TransactionType.EXPENSE,
      },
      _sum: {
        amount: true,
      },
    });

    console.log('[ReportsService] All-time expense:', allExpense);

    const totalBalance =
      Number(allIncome._sum.amount || 0) - Number(allExpense._sum.amount || 0);

    // Calculate period income
    const periodIncomeResult = await this.prisma.transaction.aggregate({
      where: {
        userId,
        type: TransactionType.INCOME,
        date: {
          gte: periodStart,
          lte: periodEnd,
        },
      },
      _sum: {
        amount: true,
      },
    });

    console.log('[ReportsService] Period income result:', periodIncomeResult);

    // Calculate period expense
    const periodExpenseResult = await this.prisma.transaction.aggregate({
      where: {
        userId,
        type: TransactionType.EXPENSE,
        date: {
          gte: periodStart,
          lte: periodEnd,
        },
      },
      _sum: {
        amount: true,
      },
    });

    console.log('[ReportsService] Period expense result:', periodExpenseResult);

    const result = {
      totalBalance: totalBalance.toFixed(2),
      periodIncome: Number(periodIncomeResult._sum.amount || 0).toFixed(2),
      periodExpense: Number(periodExpenseResult._sum.amount || 0).toFixed(2),
      period,
      periodStart: periodStart.toISOString(),
      periodEnd: periodEnd.toISOString(),
    };

    console.log('[ReportsService] Summary result:', result);
    return result;
  }

  private getPeriodDates(period: Period): {
    periodStart: Date;
    periodEnd: Date;
  } {
    const now = new Date();
    const periodEnd = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate(),
      23,
      59,
      59,
      999,
    );
    let periodStart: Date;

    switch (period) {
      case 'today':
        periodStart = new Date(
          now.getFullYear(),
          now.getMonth(),
          now.getDate(),
          0,
          0,
          0,
          0,
        );
        break;
      case 'week':
        const dayOfWeek = now.getDay();
        const diffToMonday = dayOfWeek === 0 ? 6 : dayOfWeek - 1; // Monday = 0
        periodStart = new Date(now);
        periodStart.setDate(now.getDate() - diffToMonday);
        periodStart.setHours(0, 0, 0, 0);
        break;
      case 'month':
        periodStart = new Date(
          now.getFullYear(),
          now.getMonth(),
          1,
          0,
          0,
          0,
          0,
        );
        break;
      case 'all':
        periodStart = new Date(2000, 0, 1, 0, 0, 0, 0); // Far past
        break;
      default:
        periodStart = new Date(
          now.getFullYear(),
          now.getMonth(),
          1,
          0,
          0,
          0,
          0,
        );
    }

    return { periodStart, periodEnd };
  }

  // T109: Get Pie Chart data - breakdown expenses by category
  async getPieChartData(userId: string, period: Period = 'month') {
    const { periodStart, periodEnd } = this.getPeriodDates(period);

    // T113: Aggregation query với Prisma groupBy
    const expensesByCategory = await this.prisma.transaction.groupBy({
      by: ['categoryId'],
      where: {
        userId,
        type: TransactionType.EXPENSE,
        date: {
          gte: periodStart,
          lte: periodEnd,
        },
      },
      _sum: {
        amount: true,
      },
      orderBy: {
        _sum: {
          amount: 'desc',
        },
      },
    });

    // Get category details
    const categoryIds = expensesByCategory.map((item) => item.categoryId);
    const categories = await this.prisma.category.findMany({
      where: {
        id: {
          in: categoryIds,
        },
      },
    });

    const categoryMap = new Map(categories.map((cat) => [cat.id, cat]));

    // T114: Calculate total and percentages
    const total = expensesByCategory.reduce(
      (sum, item) => sum + Number(item._sum.amount || 0),
      0,
    );

    const data = expensesByCategory.map((item) => {
      const amount = Number(item._sum.amount || 0);
      const percentage = total > 0 ? (amount / total) * 100 : 0;
      const category = categoryMap.get(item.categoryId);

      return {
        categoryId: item.categoryId,
        categoryName: category?.name || 'Unknown',
        categoryIcon: category?.icon || '📦',
        categoryColor: category?.color || '#gray',
        amount: amount.toFixed(2),
        percentage: percentage.toFixed(1), // T114: Rounding to 1 decimal place
      };
    });

    return {
      data,
      total: total.toFixed(2),
      period,
      periodStart: periodStart.toISOString(),
      periodEnd: periodEnd.toISOString(),
    };
  }

  // T110: Get Bar Chart data - income vs expense by period
  async getBarChartData(userId: string, months: number = 6) {
    const endDate = new Date();
    const startDate = new Date();
    startDate.setMonth(startDate.getMonth() - months);
    startDate.setDate(1);
    startDate.setHours(0, 0, 0, 0);

    // Get all transactions in the period
    const transactions = await this.prisma.transaction.findMany({
      where: {
        userId,
        date: {
          gte: startDate,
          lte: endDate,
        },
      },
      select: {
        type: true,
        amount: true,
        date: true,
      },
      orderBy: {
        date: 'asc',
      },
    });

    // Group by month
    const monthlyData = new Map<string, { income: number; expense: number }>();

    transactions.forEach((transaction) => {
      const date = new Date(transaction.date);
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;

      if (!monthlyData.has(monthKey)) {
        monthlyData.set(monthKey, { income: 0, expense: 0 });
      }

      const data = monthlyData.get(monthKey)!;
      if (transaction.type === TransactionType.INCOME) {
        data.income += Number(transaction.amount);
      } else {
        data.expense += Number(transaction.amount);
      }
    });

    // Convert to array format
    const data = Array.from(monthlyData.entries()).map(([month, values]) => ({
      month,
      income: values.income.toFixed(2),
      expense: values.expense.toFixed(2),
      net: (values.income - values.expense).toFixed(2),
    }));

    return {
      data,
      startDate: startDate.toISOString(),
      endDate: endDate.toISOString(),
    };
  }

  // T146: Export transactions to CSV
  async exportCsv(userId: string, query: any) {
    // Use the same filtering logic as findAll
    const { startDate, endDate, type, categoryId, search } = query;

    const where: any = {
      userId,
    };

    if (startDate || endDate) {
      where.date = {};
      if (startDate) {
        where.date.gte = new Date(startDate);
      }
      if (endDate) {
        where.date.lte = new Date(endDate);
      }
    }

    if (type) {
      where.type = type;
    }

    if (categoryId) {
      where.categoryId = categoryId;
    }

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

    // Get all matching transactions
    const transactions = await this.prisma.transaction.findMany({
      where,
      orderBy: {
        date: 'desc',
      },
      include: {
        category: true,
      },
    });

    // T148, T149: Format CSV with UTF-8 BOM and proper escaping
    const BOM = '\uFEFF';
    const headers = ['Ngày', 'Loại', 'Danh mục', 'Số tiền', 'Ghi chú'];
    const rows = transactions.map((t) => [
      this.escapeCsvField(new Date(t.date).toLocaleDateString('vi-VN')),
      this.escapeCsvField(t.type === 'INCOME' ? 'Thu nhập' : 'Chi tiêu'),
      this.escapeCsvField(t.category?.name || ''),
      this.escapeCsvField(t.amount.toString()),
      this.escapeCsvField(t.note || ''),
    ]);

    const csvContent =
      BOM + [headers, ...rows].map((row) => row.join(',')).join('\n');

    return {
      content: csvContent,
      filename: `giao-dich-${new Date().toISOString().split('T')[0]}.csv`,
      count: transactions.length,
    };
  }

  // T149: CSV field escaping helper
  private escapeCsvField(field: string): string {
    // Convert to string if not already
    const str = String(field);
    // Escape quotes by doubling them
    const escaped = str.replace(/"/g, '""');
    // Always wrap in quotes for safety
    return `"${escaped}"`;
  }
}
