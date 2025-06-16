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
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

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

  const removeFilter = (filter: string) => {
    setActiveFilters(activeFilters.filter((f) => f !== filter))
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navigation */}
      <header className="bg-white border-b border-gray-200 px-6 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-8">
            <div className="flex items-center space-x-2">
              <BarChart3 className="h-6 w-6 text-orange-500" />
            </div>

            {stockData.map((stock, index) => (
              <div key={index} className="text-sm">
                <div className="font-medium text-gray-700">{stock.name}</div>
                <div
                  className={`font-semibold ${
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

      {/* Main Content */}
      <div className="p-6">
        <div className="bg-white rounded-lg shadow-sm">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <h1 className="text-xl font-semibold text-gray-900">Open Orders</h1>
            <Button variant="outline" className="flex items-center space-x-2">
              <Download className="h-4 w-4" />
              <span>Download</span>
            </Button>
          </div>

          {/* Filters and Search */}
          <div className="p-6 border-b border-gray-200">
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
                  <Input placeholder="Search for a stock, future, option or index" className="pl-10 w-80" />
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

          {/* Orders Table */}
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="flex items-center space-x-1">
                    <span>Time</span>
                    <ArrowUpDown className="h-4 w-4" />
                  </TableHead>
                  <TableHead className="flex items-center space-x-1">
                    <span>Client</span>
                    <ArrowUpDown className="h-4 w-4" />
                  </TableHead>
                  <TableHead>Ticker</TableHead>
                  <TableHead className="flex items-center space-x-1">
                    <span>Side</span>
                    <ArrowUpDown className="h-4 w-4" />
                  </TableHead>
                  <TableHead className="flex items-center space-x-1">
                    <span>Product</span>
                    <ArrowUpDown className="h-4 w-4" />
                  </TableHead>
                  <TableHead className="flex items-center space-x-1">
                    <span>Qty (Executed/Total)</span>
                    <ArrowUpDown className="h-4 w-4" />
                  </TableHead>
                  <TableHead className="flex items-center space-x-1">
                    <span>Price</span>
                    <ArrowUpDown className="h-4 w-4" />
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
                    <TableCell className="text-right">{order.price}</TableCell>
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

          {/* Pagination */}
          <div className="flex items-center justify-end space-x-2 p-6 border-t border-gray-200">
            <Button variant="outline" size="sm" disabled>
              <ChevronLeft className="h-4 w-4 mr-1" />
              Previous
            </Button>
            <Button variant="outline" size="sm" className="bg-blue-50 text-blue-600">
              Page 1
            </Button>
            <Button variant="outline" size="sm">
              Next
              <ChevronRight className="h-4 w-4 ml-1" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
