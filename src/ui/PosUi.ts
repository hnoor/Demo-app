import {
  C4Component,
  C4Operation,
} from "@oselvar/c4";

import {
  ShopApi,
} from "../api/ShopApi.js";


@C4Component({
  container: "ShopApplication",
  tags: ["UI Layer"],
})
export class PosUi {
  constructor(
    private readonly api:
      ShopApi,
  ) {}


  @C4Operation()
  checkout(
    sku: string,
    quantity: number,
    unitPrice: number,
  ): void {
    this.api.checkout(
      sku,
      quantity,
      unitPrice,
    );
  }


  @C4Operation()
  getStock(
    sku: string,
  ): number {
    return this.api.getStock(
      sku,
    );
  }
}