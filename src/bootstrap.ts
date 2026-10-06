// Importing this module registers the
// software system and container.
import "./architecture/Model.js";

import { ShopApi } from "./api/ShopApi.js";

import { InventoryDatabase } from "./database/InventoryDatabase.js";

import { SalesDatabase } from "./database/SalesDatabase.js";

import { InventoryRepository } from "./inventory/InventoryRepository.js";

import { InventoryService } from "./inventory/InventoryService.js";

import { SalesRepository } from "./sales/SalesRepository.js";

import { SalesService } from "./sales/SalesService.js";

import { PosUi } from "./ui/PosUi.js";

import { StockAuditQueue } from "./audit/StockAuditQueue.js";

import { SupplierPortal } from "./external/SupplierPortal.js";

import { UnusedReportExporter } from "./reporting/UnusedReportExporter.js";

export function createApplication() {
  const inventoryDatabase = new InventoryDatabase();

  const salesDatabase = new SalesDatabase();

  const inventoryRepository = new InventoryRepository(inventoryDatabase);

  const salesRepository = new SalesRepository(salesDatabase);

  const stockAuditQueue = new StockAuditQueue(inventoryRepository);

  const inventoryService = new InventoryService(
    inventoryRepository,
    stockAuditQueue,
  );

  const salesService = new SalesService(salesRepository);
  const supplierPortal = new SupplierPortal(inventoryService);

  const unusedReportExporter = new UnusedReportExporter();
  const api = new ShopApi(salesService, inventoryService);

  const ui = new PosUi(api);

  return {
    ui,
    api,

    salesService,
    inventoryService,

    salesRepository,
    inventoryRepository,

    salesDatabase,
    inventoryDatabase,

    stockAuditQueue,
    supplierPortal,
    unusedReportExporter,
  };
}

export type DemoApplication = ReturnType<typeof createApplication>;
