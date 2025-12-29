import { Controller, Get, Query, UseGuards, Res } from '@nestjs/common';
import { Response } from 'express';
import { ReportsService } from './reports.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';

@Controller('reports')
@UseGuards(JwtAuthGuard)
export class ReportsController {
  constructor(private readonly reportsService: ReportsService) {}

  @Get('summary')
  async getSummary(
    @CurrentUser('id') userId: string,
    @Query('period') period?: 'today' | 'week' | 'month' | 'all',
  ) {
    console.log('[ReportsController] Summary endpoint called:', {
      userId,
      period,
    });
    const result = await this.reportsService.getSummary(
      userId,
      period || 'month',
    );
    console.log('[ReportsController] Summary response:', result);
    return result;
  }

  // T111: GET /reports/pie-chart endpoint
  @Get('pie-chart')
  getPieChart(
    @CurrentUser('id') userId: string,
    @Query('period') period?: 'today' | 'week' | 'month' | 'all',
  ) {
    return this.reportsService.getPieChartData(userId, period || 'month');
  }

  // T112: GET /reports/bar-chart endpoint
  @Get('bar-chart')
  getBarChart(
    @CurrentUser('id') userId: string,
    @Query('months') months?: number,
  ) {
    return this.reportsService.getBarChartData(
      userId,
      months ? Number(months) : 6,
    );
  }

  // T147: GET /reports/export-csv endpoint
  @Get('export-csv')
  async exportCsv(
    @CurrentUser('id') userId: string,
    @Query() query: any,
    @Res() res: Response,
  ) {
    try {
      const result = await this.reportsService.exportCsv(userId, query);

      // T150: Set response headers for CSV download
      res.setHeader('Content-Type', 'text/csv; charset=utf-8');
      res.setHeader(
        'Content-Disposition',
        `attachment; filename="${result.filename}"`,
      );

      res.send(result.content);
    } catch (error) {
      console.error('[ReportsController] Export CSV error:', error);
      res.status(500).json({ message: 'Export failed', error: error.message });
    }
  }
}
