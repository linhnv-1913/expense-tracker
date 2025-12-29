import { PrismaClient, CategoryType } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';

const connectionString =
  process.env.DATABASE_URL ||
  'postgresql://expense_tracker:expense_tracker_dev_password@localhost:5433/expense_tracker?schema=public';
const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('🌱 Seeding database...');

  // Create default expense categories
  const expenseCategories = [
    {
      name: 'Ăn uống',
      icon: '🍔',
      color: '#FF6B6B',
      type: CategoryType.EXPENSE,
    },
    {
      name: 'Nhà cửa',
      icon: '🏠',
      color: '#4ECDC4',
      type: CategoryType.EXPENSE,
    },
    {
      name: 'Di chuyển',
      icon: '🚗',
      color: '#45B7D1',
      type: CategoryType.EXPENSE,
    },
    {
      name: 'Giải trí',
      icon: '🎮',
      color: '#FFA07A',
      type: CategoryType.EXPENSE,
    },
    {
      name: 'Sức khỏe',
      icon: '💊',
      color: '#98D8C8',
      type: CategoryType.EXPENSE,
    },
    {
      name: 'Mua sắm',
      icon: '🛍️',
      color: '#F7DC6F',
      type: CategoryType.EXPENSE,
    },
    { name: 'Khác', icon: '📦', color: '#95A5A6', type: CategoryType.EXPENSE },
  ];

  // Create default income categories
  const incomeCategories = [
    { name: 'Lương', icon: '💰', color: '#52C41A', type: CategoryType.INCOME },
    { name: 'Thưởng', icon: '🎁', color: '#FFD93D', type: CategoryType.INCOME },
    { name: 'Đầu tư', icon: '📈', color: '#6BCB77', type: CategoryType.INCOME },
    { name: 'Khác', icon: '💵', color: '#95A5A6', type: CategoryType.INCOME },
  ];

  const allCategories = [...expenseCategories, ...incomeCategories];

  // Seed categories
  for (const category of allCategories) {
    const existing = await prisma.category.findFirst({
      where: {
        name: category.name,
        userId: null,
      },
    });

    if (!existing) {
      await prisma.category.create({
        data: {
          ...category,
          isDefault: true,
        },
      });
      console.log(`✓ Created category: ${category.icon} ${category.name}`);
    } else {
      console.log(
        `- Category already exists: ${category.icon} ${category.name}`,
      );
    }
  }

  console.log('✅ Seeding completed!');
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
