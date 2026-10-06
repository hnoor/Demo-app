import { C4Component, C4Operation } from "@oselvar/c4";

import {
  AuditLogger,
  LoyaltyNotifier,
  ReceiptPrinter,
  SalesMetricsPublisher,
  StockSnapshotter,
} from "./FanoutTargets.js";

@C4Component({
  container: "ShopApplication",
  tags: ["Utility"],
})
export class HighFanoutCoordinator {
  constructor(
    private readonly receiptPrinter: ReceiptPrinter,

    private readonly auditLogger: AuditLogger,

    private readonly loyaltyNotifier: LoyaltyNotifier,

    private readonly stockSnapshotter: StockSnapshotter,

    private readonly metricsPublisher: SalesMetricsPublisher,
  ) {}

  /**
   * Deliberate architecture violation.
   *
   * This component has five direct outgoing
   * dependencies.
   *
   * ARCH-003 allows a maximum of four.
   */
  @C4Operation()
  async completeSaleTasks(): Promise<void> {
    await this.receiptPrinter.printReceipt();

    await this.auditLogger.writeAuditLog();

    await this.loyaltyNotifier.notifyCustomer();

    await this.stockSnapshotter.captureStockSnapshot();

    await this.metricsPublisher.publishMetrics();
  }
}
