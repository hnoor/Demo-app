import { C4Component, C4Operation } from "@oselvar/c4";

import { ShopApi } from "../api/ShopApi.js";

@C4Component({
  container: "ShopApplication",
  tags: ["Service Layer"],
})
export class LayeringProbeService {
  constructor(private readonly api: ShopApi) {}

  /**
   * Deliberate architecture violation.
   *
   * Service Layer -> API Layer
   *
   * Expected governance rule:
   * ARCH-004
   */
  @C4Operation()
  async checkStockThroughApi(sku: string): Promise<number> {
    return await this.api.getStock(sku);
  }
}
