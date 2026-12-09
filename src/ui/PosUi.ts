import {
  C4Component,
  C4Operation,
} from "@oselvar/c4";

import {
  ShopApi,
} from "../api/ShopApi.js";


// Provides the cashier-facing entry points for checkout and stock lookup.
@C4Component({
  container: "ShopApplication",
  tags: ["UI Layer"],
})
export class PosUi {
  // Connects the UI to the shop API that handles its requests.
  constructor(
    private readonly api:
      ShopApi,
  ) {}


  // Submits the item, quantity, and price to the API and propagates checkout failures.
  @C4Operation()
  async checkout(
    sku: string,
    quantity: number,
    unitPrice: number,
  ): Promise<void> {
    await this.api.checkout(
      sku,
      quantity,
      unitPrice,
    );
  }


  // Looks up the SKU through the API and returns its available stock.
  @C4Operation()
  async getStock(
    sku: string,
  ): Promise<number> {
    return await this.api.getStock(
      sku,
    );
  }
}