import { C4Component } from "@oselvar/c4";

@C4Component({
  container: "ShopApplication",
  tags: ["Utility"],
})
export class UnusedReportExporter {
  exportReport(): string {
    return "unused report";
  }
}
