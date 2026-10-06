workspace {
  model {
    softwaresystemPointofsalesystem = softwareSystem "PointOfSaleSystem" {
      tags "POS System"
      containerShopapplication = container "ShopApplication" {
        tags "Application"
        componentInventorydatabase = component "InventoryDatabase" {
          tags "Database"
          tags "Persistence Layer"
        }
        componentInventoryrepository = component "InventoryRepository" {
          tags "Persistence Layer"
        }
        componentInventoryservice = component "InventoryService" {
          tags "Service Layer"
        }
        componentPosui = component "PosUi" {
          tags "UI Layer"
        }
        componentPricingservice = component "PricingService" {
          tags "Service Layer"
        }
        componentPromotionservice = component "PromotionService" {
          tags "Service Layer"
        }
        componentSalesdatabase = component "SalesDatabase" {
          tags "Database"
          tags "Persistence Layer"
        }
        componentSalesrepository = component "SalesRepository" {
          tags "Persistence Layer"
        }
        componentSalesservice = component "SalesService" {
          tags "Service Layer"
        }
        componentShopapi = component "ShopApi" {
          tags "API Layer"
        }
      }
    }

    componentShopapi -> componentInventoryservice "getStock"
    componentShopapi -> componentInventoryservice "reserveStock"
    componentShopapi -> componentSalesservice "recordSale"
    componentInventoryrepository -> componentInventorydatabase "getStock"
    componentInventoryrepository -> componentInventorydatabase "updateStock"
    componentInventoryservice -> componentInventoryrepository "getStock"
    componentInventoryservice -> componentInventoryrepository "updateStock"
    componentSalesrepository -> componentSalesdatabase "save"
    componentSalesservice -> componentSalesrepository "save"
    componentPosui -> componentShopapi "checkout"
    componentPosui -> componentShopapi "getStock"
    componentPricingservice -> componentPromotionservice "applyPromotion"
    componentPromotionservice -> componentPricingservice "lookupBasePrice"

    views {
      dynamic * {
        title "completes a sale" {
          componentPosui -> componentShopapi "checkout"
          componentShopapi -> componentInventoryservice "reserveStock"
          componentInventoryservice -> componentInventoryrepository "getStock"
          componentInventoryrepository -> componentInventorydatabase "getStock"
          componentInventoryservice -> componentInventoryrepository "updateStock"
          componentInventoryrepository -> componentInventorydatabase "updateStock"
          componentShopapi -> componentSalesservice "recordSale"
          componentSalesservice -> componentSalesrepository "save"
          componentSalesrepository -> componentSalesdatabase "save"
        }
      }
      dynamic * {
        title "reads stock through the normal application layers" {
          componentPosui -> componentShopapi "getStock"
          componentShopapi -> componentInventoryservice "getStock"
          componentInventoryservice -> componentInventoryrepository "getStock"
          componentInventoryrepository -> componentInventorydatabase "getStock"
        }
      }
      dynamic * {
        title "rejects a sale when stock is insufficient" {
          componentPosui -> componentShopapi "checkout"
          componentShopapi -> componentInventoryservice "reserveStock"
          componentInventoryservice -> componentInventoryrepository "getStock"
          componentInventoryrepository -> componentInventorydatabase "getStock"
        }
      }
      dynamic * {
        title "demonstrates direct circular service coupling" {
          componentPricingservice -> componentPromotionservice "applyPromotion"
          componentPromotionservice -> componentPricingservice "lookupBasePrice"
        }
      }
      styles {
        element "Database" {
          shape cylinder
        }
      }
    }
  }
}
