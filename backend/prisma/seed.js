"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const adapter_pg_1 = require("@prisma/adapter-pg");
const pg_1 = require("pg");
const connectionString = process.env.DATABASE_URL ||
    'postgresql://expense_tracker:expense_tracker_dev_password@localhost:5433/expense_tracker?schema=public';
const pool = new pg_1.Pool({ connectionString });
const adapter = new adapter_pg_1.PrismaPg(pool);
const prisma = new client_1.PrismaClient({ adapter });
async function main() {
    console.log('🌱 Seeding database...');
    const expenseCategories = [
        {
            name: 'Ăn uống',
            icon: '🍔',
            color: '#FF6B6B',
            type: client_1.CategoryType.EXPENSE,
        },
        {
            name: 'Nhà cửa',
            icon: '🏠',
            color: '#4ECDC4',
            type: client_1.CategoryType.EXPENSE,
        },
        {
            name: 'Di chuyển',
            icon: '🚗',
            color: '#45B7D1',
            type: client_1.CategoryType.EXPENSE,
        },
        {
            name: 'Giải trí',
            icon: '🎮',
            color: '#FFA07A',
            type: client_1.CategoryType.EXPENSE,
        },
        {
            name: 'Sức khỏe',
            icon: '💊',
            color: '#98D8C8',
            type: client_1.CategoryType.EXPENSE,
        },
        {
            name: 'Mua sắm',
            icon: '🛍️',
            color: '#F7DC6F',
            type: client_1.CategoryType.EXPENSE,
        },
        { name: 'Khác', icon: '📦', color: '#95A5A6', type: client_1.CategoryType.EXPENSE },
    ];
    const incomeCategories = [
        { name: 'Lương', icon: '💰', color: '#52C41A', type: client_1.CategoryType.INCOME },
        { name: 'Thưởng', icon: '🎁', color: '#FFD93D', type: client_1.CategoryType.INCOME },
        { name: 'Đầu tư', icon: '📈', color: '#6BCB77', type: client_1.CategoryType.INCOME },
        { name: 'Khác', icon: '💵', color: '#95A5A6', type: client_1.CategoryType.INCOME },
    ];
    const allCategories = [...expenseCategories, ...incomeCategories];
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
        }
        else {
            console.log(`- Category already exists: ${category.icon} ${category.name}`);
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
//# sourceMappingURL=seed.js.map