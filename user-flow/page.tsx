"use client"

import { useRouter } from "next/navigation"
import { Card } from "@/components/ui/card"
import { ArrowLeft, ArrowDown } from "lucide-react"

export default function UserFlowPage() {
  const router = useRouter()

  return (
    <div className="min-h-screen bg-[#F0F0F0] pb-20">
      {/* Header */}
      <div className="bg-[#16315E] text-white p-6 flex items-center gap-4">
        <button onClick={() => router.back()}>
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-xl font-bold">User Flow Diagram</h1>
      </div>

      <div className="p-6">
        <div className="space-y-4">
          {/* Login */}
          <Card className="p-4 bg-[#16315E] text-white">
            <p className="font-semibold text-center">1. Login</p>
            <p className="text-xs text-center opacity-80 mt-1">Language Selection</p>
          </Card>

          <div className="flex justify-center">
            <ArrowDown className="w-6 h-6 text-[#333333]/40" />
          </div>

          {/* Dashboard */}
          <Card className="p-4 bg-[#EF4343] text-white">
            <p className="font-semibold text-center">2. Dashboard</p>
            <p className="text-xs text-center opacity-80 mt-1">Project Info & Stats</p>
          </Card>

          <div className="flex justify-center">
            <ArrowDown className="w-6 h-6 text-[#333333]/40" />
          </div>

          {/* Main Flow */}
          <div className="grid grid-cols-3 gap-2">
            <Card className="p-3 bg-white">
              <p className="text-xs font-semibold text-[#333333] text-center">3a. Capture Photo</p>
            </Card>
            <Card className="p-3 bg-white">
              <p className="text-xs font-semibold text-[#333333] text-center">3b. Error Summary</p>
            </Card>
            <Card className="p-3 bg-white">
              <p className="text-xs font-semibold text-[#333333] text-center">3c. Settings</p>
            </Card>
          </div>

          <div className="flex justify-center">
            <ArrowDown className="w-6 h-6 text-[#333333]/40" />
          </div>

          {/* AI Analysis */}
          <Card className="p-4 bg-[#EF8563] text-white">
            <p className="font-semibold text-center">4. AI Analysis</p>
            <p className="text-xs text-center opacity-80 mt-1">{"<5 seconds"}</p>
          </Card>

          <div className="flex justify-center">
            <ArrowDown className="w-6 h-6 text-[#333333]/40" />
          </div>

          {/* Error Details */}
          <Card className="p-4 bg-white">
            <p className="font-semibold text-[#333333] text-center">5. Error Details</p>
            <p className="text-xs text-[#333333]/60 text-center mt-1">Type, Location, Severity</p>
          </Card>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <div className="flex justify-center">
                <ArrowDown className="w-6 h-6 text-[#333333]/40" />
              </div>
              <Card className="p-3 bg-[#86DE8C]">
                <p className="text-xs font-semibold text-[#333333] text-center">6a. Mark Resolved</p>
              </Card>
            </div>
            <div className="space-y-2">
              <div className="flex justify-center">
                <ArrowDown className="w-6 h-6 text-[#333333]/40" />
              </div>
              <Card className="p-3 bg-[#EF4343] text-white">
                <p className="text-xs font-semibold text-center">6b. Report Incorrect</p>
              </Card>
            </div>
          </div>

          <div className="flex justify-center">
            <ArrowDown className="w-6 h-6 text-[#333333]/40" />
          </div>

          {/* Export */}
          <Card className="p-4 bg-[#16315E] text-white">
            <p className="font-semibold text-center">7. Export PDF</p>
            <p className="text-xs text-center opacity-80 mt-1">Send to Project Team</p>
          </Card>
        </div>

        {/* Legend */}
        <Card className="p-4 mt-8">
          <h3 className="font-semibold text-[#333333] mb-3">Flow Legend</h3>
          <div className="space-y-2 text-xs">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-[#16315E] rounded"></div>
              <span className="text-[#333333]">Primary Actions</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-[#EF4343] rounded"></div>
              <span className="text-[#333333]">Critical Actions</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-[#86DE8C] rounded"></div>
              <span className="text-[#333333]">Success Actions</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-white border border-[#333333]/20 rounded"></div>
              <span className="text-[#333333]">Secondary Screens</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
