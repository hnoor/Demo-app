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


// Wires fresh in-memory stores to the repositories, services, API, and UI and returns them together.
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
    );

  const ui =
    new PosUi(
      api,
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