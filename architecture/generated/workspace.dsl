workspace {
  model {
    softwaresystemPointofsalesystem = softwareSystem "PointOfSaleSystem" {
      tags "POS System"
      containerShopapplication = container "ShopApplication" {
        tags "Application"
        componentDailyreportingservice = component "DailyReportingService" {
          tags "Service Layer"
        }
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
        componentLayeringprobeservice = component "LayeringProbeService" {
          tags "Service Layer"
        }
        componentPosui = component "PosUi" {
          tags "UI Layer"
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
        componentSharedreportingdatabase = component "SharedReportingDatabase" {
          tags "Database"
          tags "Persistence Layer"
        }
        componentShopapi = component "ShopApi" {
          tags "API Layer"
        }
        componentStockanalyticsservice = component "StockAnalyticsService" {
          tags "Service Layer"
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
    componentDailyreportingservice -> componentSharedreportingdatabase "saveSnapshot"
    componentLayeringprobeservice -> componentShopapi "getStock"
    componentStockanalyticsservice -> componentSharedreportingdatabase "saveSnapshot"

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
        title "allows a service to call upward into the API layer" {
          componentLayeringprobeservice -> componentShopapi "getStock"
          componentShopapi -> componentInventoryservice "getStock"
          componentInventoryservice -> componentInventoryrepository "getStock"
          componentInventoryrepository -> componentInventorydatabase "getStock"
        }
      }
      dynamic * {
        title "allows multiple services to use the shared reporting database" {
          componentDailyreportingservice -> componentSharedreportingdatabase "saveSnapshot"
          componentStockanalyticsservice -> componentSharedreportingdatabase "saveSnapshot"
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
