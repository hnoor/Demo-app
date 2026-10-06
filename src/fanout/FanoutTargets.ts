import { C4Component, C4Operation } from "@oselvar/c4";

@C4Component({
  container: "ShopApplication",
  tags: ["Utility"],
})
export class ReceiptPrinter {
  @C4Operation()
  async printReceipt(): Promise<string> {
    return "receipt printed";
  }
}

@C4Component({
  container: "ShopApplication",
  tags: ["Utility"],
})
export class AuditLogger {
  @C4Operation()
  async writeAuditLog(): Promise<string> {
    return "audit written";
  }
}

@C4Component({
  container: "ShopApplication",
  tags: ["Utility"],
})
export class LoyaltyNotifier {
  @C4Operation()
  async notifyCustomer(): Promise<string> {
    return "customer notified";
  }
}

@C4Component({
  container: "ShopApplication",
  tags: ["Utility"],
})
export class StockSnapshotter {
  @C4Operation()
  async captureStockSnapshot(): Promise<string> {
    return "snapshot captured";
  }
}

@C4Component({
  container: "ShopApplication",
  tags: ["Utility"],
})
export class SalesMetricsPublisher {
  @C4Operation()
  async publishMetrics(): Promise<string> {
    return "metrics published";
  }
}
