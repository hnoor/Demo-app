import {
  C4Container,
  C4SoftwareSystem,
} from "@oselvar/c4";


// Defines the point-of-sale system boundary in the C4 model.
@C4SoftwareSystem({
  tags: ["POS System"],
})
export class PointOfSaleSystem {}


// Groups the shop application components into one container within the POS system.
@C4Container({
  softwareSystem: "PointOfSaleSystem",
  tags: ["Application"],
})
export class ShopApplication {}