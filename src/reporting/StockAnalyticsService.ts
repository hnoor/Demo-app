import { C4Component, C4Operation } from "@oselvar/c4";

import { SharedReportingDatabase } from "../database/SharedReportingDatabase.js";

@C4Component({
  container: "ShopApplication",
  tags: ["Service Layer"],
})
export class StockAnalyticsService {
  constructor(private readonly database: SharedReportingDatabase) {}

  @C4Operation()
  async storeStockMetric(stockCount: number): Promise<void> {
    await this.database.saveSnapshot({
      name: "stock-count",
      value: stockCount,
    });
  }
}
