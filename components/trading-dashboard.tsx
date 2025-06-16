"use client"

import { useState } from "react"
import {
  BarChart3,
  Download,
  User,
  X,
  Search,
  ChevronDown,
  ArrowUpDown,
  MoreHorizontal,
  ChevronLeft,
  ChevronRight,
  Menu,
  Filter,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Card, CardContent } from "@/components/ui/card"

const stockData = [
  { name: "SIGNORIA", value: "0.00", change: "neutral" },
  { name: "NIFTY BANK", value: "52,323.30", change: "positive" },
  { name: "NIFTY FIN SERVICE", value: "25,255.75", change: "positive" },
  { name: "RELCHEMO", value: "162.73", change: "positive" },
]

const ordersData = [
  {
    time: "08:14:31",
    client: "AAA001",
    ticker: "RELIANCE",
    side: "Buy",
    product: "CNC",
    qty: "50/100",
    price: "250.50",
    hasIcon: true,
  },
  {
    time: "08:14:31",
    client: "AAA003",
    ticker: "MRF",
    side: "Buy",
    product: "NRML",
    qty: "10/20",
    price: "2,700.00",
    hasIcon: false,
  },
  {
    time: "08:14:31",
    client: "AAA002",
    ticker: "ASIANPAINT",
    side: "Buy",
    product: "NRML",
    qty: "10/30",
    price: "1,500.60",
    hasIcon: true,
  },
  {
    time: "08:14:31",
    client: "AAA002",
    ticker: "TATAINVEST",
    side: "Sell",
    product: "INTRADAY",
    qty: "10/10",
    price: "2,300.10",
    hasIcon: false,
  },
]

export default function TradingDashboard() {
  const [activeFilters, setActiveFilters] = useState(["RELIANCE", "ASIANPAINT"])
  const [showMobileFilters, setShowMobileFilters] = useState(false)

  const removeFilter = (filter: string) => {
    setActiveFilters(activeFilters.filter((f) => f !== filter))
  }

  const StockTicker = ({ className = "" }: { className?: string }) => (
    <div className={`flex  flex-wrap overflow-x-auto scrollbar-hide ${className} ` }>
      {stockData.map((stock, index) => (
        <div key={index} className="flex-shrink-0 px-4 py-2 min-w-[120px]">
          <div className="text-xs font-medium text-gray-700 truncate">{stock.name}</div>
          <div
            className={`text-sm font-semibold ${
              stock.change === "positive"
                ? "text-green-600"
                : stock.change === "negative"
                  ? "text-red-600"
                  : "text-gray-600"
            }`}
          >
            {stock.value}
          </div>
        </div>
      ))}
    </div>
  )

  const MobileNavMenu = () => (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="sm" className="md:hidden">
          <Menu className="h-5 w-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-[300px]">
        <div className="flex flex-col space-y-4 mt-8">
          <Button variant="ghost" className="justify-start">
            MARKETWATCH
          </Button>
          <Button variant="ghost" className="justify-start">
            EXCHANGE FILES
          </Button>
          <Button variant="ghost" className="justify-start">
            PORTFOLIO
          </Button>
          <Button variant="ghost" className="justify-start">
            FUNDS
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  )

  const MobileOrderCard = ({ order, index }: { order: (typeof ordersData)[0]; index: number }) => (
    <Card key={index} className="mb-3">
      <CardContent className="p-4">
        <div className="flex justify-between items-start mb-3">
          <div className="flex items-center space-x-2">
            <span className="font-semibold text-base">{order.ticker}</span>
            {order.hasIcon && <div className="w-2 h-2 bg-blue-500 rounded-full"></div>}
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>Modify</DropdownMenuItem>
              <DropdownMenuItem>Cancel</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="flex space-x-2 mb-3">
          <Badge
            variant="secondary"
            className={`${order.side === "Buy" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}
          >
            {order.side}
          </Badge>
          <Badge variant="outline">{order.product}</Badge>
        </div>

        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <div className="text-gray-500">Client</div>
            <div className="font-medium">{order.client}</div>
          </div>
          <div>
            <div className="text-gray-500">Time</div>
            <div className="font-medium">{order.time}</div>
          </div>
          <div>
            <div className="text-gray-500">Quantity</div>
            <div className="font-medium">{order.qty}</div>
          </div>
          <div>
            <div className="text-gray-500">Price</div>
            <div className="font-semibold text-lg">₹{order.price}</div>
          </div>
        </div>
      </CardContent>
    </Card>
  )

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile Header */}
      <header className="md:hidden bg-white border-b border-gray-200 px-4 py-3 sticky top-0 z-50">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <BarChart3 className="h-6 w-6 text-orange-500" />
            <span className="font-semibold text-lg">Trading</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="bg-gray-100 px-3 py-1 rounded text-sm font-medium">LK</div>
            <MobileNavMenu />
          </div>
        </div>
      </header>

      {/* Desktop Header */}
      <header className="hidden md:block bg-white border-b border-gray-200 px-6 py-3 sticky top-0 z-50">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-8">
            <div className="flex items-center space-x-2">
              <BarChart3 className="h-6 w-6 text-orange-500" />
            </div>
            <StockTicker />
          </div>

          <div className="flex items-center space-x-6">
            <span className="text-sm text-gray-600 hover:text-gray-900 cursor-pointer">MARKETWATCH</span>
            <span className="text-sm text-gray-600 hover:text-gray-900 cursor-pointer">EXCHANGE FILES</span>

            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center space-x-1 text-sm text-gray-600 hover:text-gray-900">
                <span>PORTFOLIO</span>
                <ChevronDown className="h-4 w-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem>Holdings</DropdownMenuItem>
                <DropdownMenuItem>Positions</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center space-x-1 text-sm text-gray-600 hover:text-gray-900">
                <span>FUNDS</span>
                <ChevronDown className="h-4 w-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem>Add Funds</DropdownMenuItem>
                <DropdownMenuItem>Withdraw</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <div className="bg-gray-100 px-3 py-1 rounded text-sm font-medium">LK</div>
          </div>
        </div>
      </header>

      {/* Mobile Stock Ticker */}
      <div className="md:hidden bg-white border-b border-gray-200">
        <StockTicker className="py-2" />
      </div>

      {/* Main Content */}
      <div className="p-4 md:p-6">
          {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 md:p-6 border-b border-gray-200 space-y-4 sm:space-y-0">
            <h1 className="text-xl font-semibold text-gray-900">Open Orders</h1>
            <Button variant="outline" className="flex items-center space-x-2 w-full sm:w-auto">
              <Download className="h-4 w-4" />
              <span>Download</span>
            </Button>
          </div>
        <div className="bg-white rounded-lg shadow-sm">
          
          {/* Filters - Mobile */}
          <div className="md:hidden p-4 border-b border-gray-200 w-auto  ">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <div className="flex items-center space-x-2 bg-gray-100 px-3 py-2 rounded">
                  <span className="text-sm font-medium">AAA002</span>
                  <User className="h-4 w-4 text-gray-500" />
                </div>
                <Badge variant="secondary" className="flex items-center space-x-1">
                  <span>Lalit</span>
                  <X className="h-3 w-3 cursor-pointer" />
                </Badge>
              </div>
              <Button variant="ghost" size="sm" onClick={() => setShowMobileFilters(!showMobileFilters)}>
                <Filter className="h-4 w-4" />
              </Button>
            </div>

             
              <div className="space-y-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 " />
                  <Input placeholder="Search stocks..." className="pl-10 w-full" />
                </div>

                <div className="flex flex-wrap gap-2">
                  {activeFilters.map((filter) => (
                    <Badge key={filter} variant="secondary" className="flex items-center space-x-1">
                      <span>{filter}</span>
                      <X className="h-3 w-3 cursor-pointer" onClick={() => removeFilter(filter)} />
                    </Badge>
                  ))}
                </div>

                <Button variant="destructive" size="sm" className="w-full">
                  <X className="h-4 w-4 mr-1" />
                  Cancel all
                </Button>
              </div>
            
          </div>

          {/* Filters - Desktop */}
          <div className="hidden md:block p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2 bg-gray-100 px-3 py-2 rounded">
                  <span className="text-sm font-medium">AAA002</span>
                  <User className="h-4 w-4 text-gray-500" />
                </div>

                <Badge variant="secondary" className="flex items-center space-x-1">
                  <span>Lalit</span>
                  <X className="h-3 w-3 cursor-pointer" />
                </Badge>

                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input placeholder="Search for a stock, future, option or index" className="pl-10 w-full" />
                </div>
              </div>

              <div className="flex items-center space-x-2">
                {activeFilters.map((filter) => (
                  <Badge key={filter} variant="secondary" className="flex items-center space-x-1">
                    <span>{filter}</span>
                    <X className="h-3 w-3 cursor-pointer" onClick={() => removeFilter(filter)} />
                  </Badge>
                ))}

                <Button variant="destructive" size="sm">
                  <X className="h-4 w-4 mr-1" />
                  Cancel all
                </Button>
              </div>
            </div>
          </div>

          {/* Orders Table - Desktop */}
          <div className="hidden md:block overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="flex items-center space-x-1">
                    <span>Time</span>
                    <ArrowUpDown className="h-4 w-4" />
                  </TableHead>
                  <TableHead>
                    <div className="flex items-center space-x-1">
                      <span>Client</span>
                      <ArrowUpDown className="h-4 w-4" />
                    </div>
                  </TableHead>
                  <TableHead>Ticker</TableHead>
                  <TableHead>
                    <div className="flex items-center space-x-1">
                      <span>Side</span>
                      <ArrowUpDown className="h-4 w-4" />
                    </div>
                  </TableHead>
                  <TableHead>
                    <div className="flex items-center space-x-1">
                      <span>Product</span>
                      <ArrowUpDown className="h-4 w-4" />
                    </div>
                  </TableHead>
                  <TableHead>
                    <div className="flex items-center space-x-1">
                      <span>Qty (Executed/Total)</span>
                      <ArrowUpDown className="h-4 w-4" />
                    </div>
                  </TableHead>
                  <TableHead>
                    <div className="flex items-center space-x-1">
                      <span>Price</span>
                      <ArrowUpDown className="h-4 w-4" />
                    </div>
                  </TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {ordersData.map((order, index) => (
                  <TableRow key={index}>
                    <TableCell className="font-medium">{order.time}</TableCell>
                    <TableCell>{order.client}</TableCell>
                    <TableCell className="flex items-center space-x-2">
                      <span>{order.ticker}</span>
                      {order.hasIcon && <div className="w-2 h-2 bg-blue-500 rounded-full"></div>}
                    </TableCell>
                    <TableCell>
                      <span className={order.side === "Buy" ? "text-green-600" : "text-red-600"}>{order.side}</span>
                    </TableCell>
                    <TableCell>{order.product}</TableCell>
                    <TableCell className="text-right">{order.qty}</TableCell>
                    <TableCell className="text-right">₹{order.price}</TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent>
                          <DropdownMenuItem>Modify</DropdownMenuItem>
                          <DropdownMenuItem>Cancel</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* Orders Cards - Mobile */}
          <div className="md:hidden p-4">
            {ordersData.map((order, index) => (
              <MobileOrderCard key={index} order={order} index={index} />
            ))}
          </div>

          {/* Pagination */}
          <div className="flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0 p-4 md:p-6 border-t border-gray-200">
            <div className="text-sm text-gray-500 order-2 sm:order-1">Showing 1-4 of 4 orders</div>
            <div className="flex items-center space-x-2 order-1 sm:order-2">
              <Button variant="outline" size="sm" disabled className="flex items-center space-x-1">
                <ChevronLeft className="h-4 w-4" />
                <span className="hidden sm:inline">Previous</span>
              </Button>
              <Button variant="outline" size="sm" className="bg-blue-50 text-blue-600 border-blue-200">
                1
              </Button>
              <Button variant="outline" size="sm" className="flex items-center space-x-1">
                <span className="hidden sm:inline">Next</span>
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

