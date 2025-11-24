"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Download, MapPin } from "lucide-react"

export default function ErrorSummaryPage() {
  const router = useRouter()
  const [filter, setFilter] = useState<"all" | "pending" | "resolved">("all")

  const errors = [
    {
      id: 1,
      title: "Concrete Surface Crack",
      location: "Floor 12, Section B",
      severity: "High",
      status: "pending",
      date: "Today, 10:30 AM",
      type: "Structural",
    },
    {
      id: 2,
      title: "Rebar Spacing Issue",
      location: "Floor 11, Section A",
      severity: "Medium",
      status: "resolved",
      date: "Yesterday, 2:15 PM",
      type: "Reinforcement",
    },
    {
      id: 3,
      title: "Wall Alignment Error",
      location: "Floor 10, Section C",
      severity: "Low",
      status: "pending",
      date: "2 days ago",
      type: "Alignment",
    },
    {
      id: 4,
      title: "Concrete Spalling",
      location: "Floor 12, Section D",
      severity: "High",
      status: "pending",
      date: "3 days ago",
      type: "Structural",
    },
  ]

  const filteredErrors = errors.filter((error) => filter === "all" || error.status === filter)

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "High":
        return "bg-[#EF4343] text-white"
      case "Medium":
        return "bg-[#EF8563] text-white"
      case "Low":
        return "bg-[#86DE8C] text-[#333333]"
      default:
        return "bg-gray-500 text-white"
    }
  }

  return (
    <div className="min-h-screen bg-[#F0F0F0] pb-20">
      {/* Header */}
      <div className="bg-[#16315E] text-white p-6">
        <div className="flex items-center gap-4 mb-4">
          <button onClick={() => router.back()}>
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-xl font-bold">Error Summary</h1>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mt-4">
          <div className="bg-white/10 rounded-lg p-3 text-center">
            <p className="text-2xl font-bold">{errors.length}</p>
            <p className="text-xs opacity-80">Total</p>
          </div>
          <div className="bg-white/10 rounded-lg p-3 text-center">
            <p className="text-2xl font-bold">{errors.filter((e) => e.status === "pending").length}</p>
            <p className="text-xs opacity-80">Pending</p>
          </div>
          <div className="bg-white/10 rounded-lg p-3 text-center">
            <p className="text-2xl font-bold">{errors.filter((e) => e.status === "resolved").length}</p>
            <p className="text-xs opacity-80">Resolved</p>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-4">
        {/* Filter Buttons */}
        <div className="flex gap-2">
          <Button
            onClick={() => setFilter("all")}
            variant={filter === "all" ? "default" : "outline"}
            className={filter === "all" ? "bg-[#16315E] text-white" : "bg-white text-[#333333]"}
          >
            All
          </Button>
          <Button
            onClick={() => setFilter("pending")}
            variant={filter === "pending" ? "default" : "outline"}
            className={filter === "pending" ? "bg-[#EF8563] text-white" : "bg-white text-[#333333]"}
          >
            Pending
          </Button>
          <Button
            onClick={() => setFilter("resolved")}
            variant={filter === "resolved" ? "default" : "outline"}
            className={filter === "resolved" ? "bg-[#86DE8C] text-[#333333]" : "bg-white text-[#333333]"}
          >
            Resolved
          </Button>
        </div>

        {/* Error List */}
        <div className="space-y-3">
          {filteredErrors.map((error) => (
            <Card
              key={error.id}
              className="p-4 cursor-pointer hover:shadow-md transition-shadow"
              onClick={() => router.push("/error-details")}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h3 className="font-semibold text-[#333333] mb-1">{error.title}</h3>
                  <div className="flex items-center gap-2 text-sm text-[#333333]/60">
                    <MapPin className="w-3 h-3" />
                    {error.location}
                  </div>
                </div>
                <Badge className={getSeverityColor(error.severity)}>{error.severity}</Badge>
              </div>

              <div className="flex items-center justify-between text-xs">
                <span className="text-[#333333]/60">{error.type}</span>
                <span className="text-[#333333]/60">{error.date}</span>
              </div>
            </Card>
          ))}
        </div>

        {/* Export Button */}
        <Button
          onClick={() => router.push("/export-pdf")}
          className="w-full bg-[#EF4343] hover:bg-[#EF4343]/90 text-white h-12 text-base font-semibold"
        >
          <Download className="w-5 h-5 mr-2" />
          Export PDF Report
        </Button>
      </div>
    </div>
  )
}
