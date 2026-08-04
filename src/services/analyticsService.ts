import { AnalyticsSummary, MonthlyDemandPoint, SupercarDemand } from '../types';
import { MOCK_ANALYTICS_SUMMARY, MOCK_MONTHLY_DEMAND, MOCK_SUPERCAR_DEMAND } from '../constants/mockData';

export class AnalyticsService {
  static async getSummary(): Promise<AnalyticsSummary> {
    await new Promise((r) => setTimeout(r, 200));
    return { ...MOCK_ANALYTICS_SUMMARY };
  }

  static async getMonthlyDemand(): Promise<MonthlyDemandPoint[]> {
    await new Promise((r) => setTimeout(r, 200));
    return [...MOCK_MONTHLY_DEMAND];
  }

  static async getSupercarPopularity(): Promise<SupercarDemand[]> {
    await new Promise((r) => setTimeout(r, 150));
    return [...MOCK_SUPERCAR_DEMAND];
  }

  static async exportPDF(): Promise<boolean> {
    await new Promise((r) => setTimeout(r, 600));
    return true;
  }

  static async exportCSV(): Promise<boolean> {
    await new Promise((r) => setTimeout(r, 400));
    return true;
  }
}
