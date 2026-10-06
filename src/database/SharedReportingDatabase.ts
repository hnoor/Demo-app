import { C4Component, C4Operation } from "@oselvar/c4";

export interface ReportingSnapshot {
  name: string;
  value: number;
}

@C4Component({
  container: "ShopApplication",
  tags: ["Database", "Persistence Layer"],
})
export class SharedReportingDatabase {
  private readonly snapshots: ReportingSnapshot[] = [];

  @C4Operation()
  async saveSnapshot(snapshot: ReportingSnapshot): Promise<void> {
    this.snapshots.push(snapshot);
  }

  all(): ReportingSnapshot[] {
    return [...this.snapshots];
  }
}
