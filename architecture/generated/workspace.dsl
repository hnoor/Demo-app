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
        componentStockauditqueue = component "StockAuditQueue" {
          tags "Messaging"
        }
        componentUnusedreportexporter = component "UnusedReportExporter" {
          tags "Utility"
        }
      }
    }
    softwaresystemSupplierportal = softwareSystem "SupplierPortal" {
      tags "External"
    }

    componentShopapi -> componentInventoryservice "auditStock"
    componentShopapi -> componentInventoryservice "getStock"
    componentShopapi -> componentInventoryservice "reserveStock"
    componentShopapi -> componentSalesservice "recordSale"
    componentInventoryrepository -> componentInventorydatabase "getStock"
    componentInventoryrepository -> componentInventorydatabase "updateStock"
    componentInventoryservice -> componentInventoryrepository "getStock"
    componentInventoryservice -> componentInventoryrepository "updateStock"
    componentInventoryservice -> componentStockauditqueue "auditStock"
    componentSalesrepository -> componentSalesdatabase "save"
    componentSalesservice -> componentSalesrepository "save"
    componentPosui -> componentShopapi "checkout"
    componentPosui -> componentShopapi "getStock"
    componentPosui -> componentShopapi "runStockAudit"
    componentStockauditqueue -> componentInventoryrepository "getStock"
    softwaresystemSupplierportal -> componentInventoryservice "getStock"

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
        title "runs a deep stock audit path" {
          componentPosui -> componentShopapi "runStockAudit"
          componentShopapi -> componentInventoryservice "auditStock"
          componentInventoryservice -> componentStockauditqueue "auditStock"
          componentStockauditqueue -> componentInventoryrepository "getStock"
          componentInventoryrepository -> componentInventorydatabase "getStock"
        }
      }
      dynamic * {
        title "allows the supplier portal to bypass the API" {
          softwaresystemSupplierportal -> componentInventoryservice "getStock"
          componentInventoryservice -> componentInventoryrepository "getStock"
          componentInventoryrepository -> componentInventorydatabase "getStock"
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
