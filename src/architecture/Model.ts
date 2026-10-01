import {
  C4Container,
  C4SoftwareSystem,
} from "@oselvar/c4";


@C4SoftwareSystem({
  tags: ["POS System"],
})
export class PointOfSaleSystem {}


@C4Container({
  softwareSystem: "PointOfSaleSystem",
  tags: ["Application"],
})
export class ShopApplication {}