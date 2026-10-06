import { C4Component, C4Operation } from "@oselvar/c4";

import { SharedReportingDatabase } from "../database/SharedReportingDatabase.js";

@C4Component({
  container: "ShopApplication",
  tags: ["Service Layer"],
})
export class DailyReportingService {
  constructor(private readonly database: SharedReportingDatabase) {}

  @C4Operation()
  async storeDailySalesTotal(total: number): Promise<void> {
    await this.database.saveSnapshot({
      name: "daily-sales",
      value: total,
    });
  }
}
