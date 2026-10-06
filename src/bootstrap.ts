// Importing this module registers the
// software system and container.
import "./architecture/Model.js";

import {
  ShopApi,
} from "./api/ShopApi.js";

import {
  InventoryDatabase,
} from "./database/InventoryDatabase.js";

import {
  SalesDatabase,
} from "./database/SalesDatabase.js";

import {
  InventoryRepository,
} from "./inventory/InventoryRepository.js";

import {
  InventoryService,
} from "./inventory/InventoryService.js";

import {
  SalesRepository,
} from "./sales/SalesRepository.js";

import {
  SalesService,
} from "./sales/SalesService.js";

import {
  PosUi,
} from "./ui/PosUi.js";


export function createApplication() {
  const inventoryDatabase =
    new InventoryDatabase();

  const salesDatabase =
    new SalesDatabase();

  const inventoryRepository =
    new InventoryRepository(
      inventoryDatabase,
    );

  const salesRepository =
    new SalesRepository(
      salesDatabase,
    );

  const inventoryService =
    new InventoryService(
      inventoryRepository,
    );

  const salesService =
    new SalesService(
      salesRepository,
    );

  const api =
    new ShopApi(
        salesService,
        inventoryService,
        inventoryDatabase,
    );

  const ui =
    new PosUi(
        api,
        inventoryDatabase,
    );

  return {
    ui,
    api,

    salesService,
    inventoryService,

    salesRepository,
    inventoryRepository,

    salesDatabase,
    inventoryDatabase,
  };
}


export type DemoApplication =
  ReturnType<typeof createApplication>;