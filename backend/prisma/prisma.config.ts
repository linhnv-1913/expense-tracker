import { defineConfig } from '@prisma/internals';
import { PgDialect } from '@prisma/internals/dist/dialect';

export default defineConfig({
  datasources: {
    db: {
      adapter: new PgDialect({
        url: 'postgresql://expense_tracker:expense_tracker_dev_password@localhost:5433/expense_tracker?schema=public',
      }),
    },
  },
});
