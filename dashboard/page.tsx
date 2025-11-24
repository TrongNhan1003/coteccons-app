"use client"

import { useRouter } from "next/navigation"
import { Card } from "@/components/ui/card"
import { Camera, FileText, Settings, AlertCircle, CheckCircle, Clock, Menu, User } from "lucide-react"

export default function DashboardPage() {
  const router = useRouter()

  const stats = [
    { label: "Total Errors", value: "24", icon: AlertCircle, bgColor: "bg-[#EF4343]/10", iconColor: "text-[#EF4343]" },
    { label: "Resolved", value: "18", icon: CheckCircle, bgColor: "bg-[#86DE8C]/10", iconColor: "text-[#86DE8C]" },
    { label: "Pending", value: "6", icon: Clock, bgColor: "bg-[#EF8563]/10", iconColor: "text-[#EF8563]" },
  ]

  const quickActions = [
    { label: "Capture Photo", icon: Camera, path: "/capture" },
    { label: "View Reports", icon: FileText, path: "/error-summary" },
    { label: "Settings", icon: Settings, path: "/settings" },
  ]

  return (
    <div className="min-h-screen bg-[#F0F0F0] dark:bg-[#1A1A1A]">
      <div className="bg-[#16315E] text-white px-4 py-4">
        <div className="flex items-center justify-between mb-4">
          <button className="p-2 hover:bg-white/10 rounded-lg transition-colors">
            <Menu className="w-6 h-6" />
          </button>
          <h1 className="text-lg font-semibold">Landmark 81 Tower</h1>
          <button className="p-1 hover:bg-white/10 rounded-full transition-colors">
            <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
              <User className="w-5 h-5" />
            </div>
          </button>
        </div>
        <div className="text-sm opacity-90">
          <p className="font-medium">Project: Landmark 81 Tower</p>
          <p className="text-xs opacity-75 mt-1">Site Engineer: Nguyen Van A</p>
        </div>
      </div>

      <div className="px-4 py-6">
        <div className="grid grid-cols-3 gap-3">
          {stats.map((stat) => (
            <Card key={stat.label} className={`p-3 ${stat.bgColor} border-none dark:bg-opacity-20`}>
              <div className="flex flex-col items-center text-center">
                <stat.icon className={`w-6 h-6 ${stat.iconColor} mb-2`} />
                <p className="text-2xl font-bold text-[#333333] dark:text-[#F9FAFB]">{stat.value}</p>
                <p className="text-[10px] text-[#333333]/70 dark:text-[#D1D5DB]/70 mt-1 leading-tight">{stat.label}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>

      <div className="px-4">
        <h2 className="text-base font-semibold text-[#333333] dark:text-[#F9FAFB] mb-3">Quick Actions</h2>
        <div className="grid grid-cols-2 gap-3">
          {quickActions.map((action) => (
            <Card
              key={action.label}
              onClick={() => router.push(action.path)}
              className="p-4 bg-white dark:bg-[#2D2D2D] dark:border-[#374151] hover:shadow-md transition-shadow cursor-pointer"
            >
              <div className="flex flex-col items-center text-center gap-3">
                <div className="w-12 h-12 bg-[#16315E] rounded-xl flex items-center justify-center">
                  <action.icon className="w-6 h-6 text-white" />
                </div>
                <p className="text-sm font-medium text-[#333333] dark:text-[#F9FAFB]">{action.label}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="px-4 mt-6 pb-24">
        <h2 className="text-base font-semibold text-[#333333] dark:text-[#F9FAFB] mb-3">Recent Activity</h2>
        <div className="space-y-3">
          {[
            { title: "Concrete crack detected", time: "2 hours ago", status: "pending" },
            { title: "Rebar spacing issue resolved", time: "5 hours ago", status: "resolved" },
            { title: "Wall alignment error", time: "1 day ago", status: "pending" },
          ].map((activity, i) => (
            <Card key={i} className="p-4 bg-white dark:bg-[#2D2D2D] dark:border-[#374151]">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-medium text-[#333333] dark:text-[#F9FAFB] text-sm">{activity.title}</p>
                  <p className="text-xs text-[#333333]/60 dark:text-[#D1D5DB] mt-1">{activity.time}</p>
                </div>
                <span
                  className={`text-xs px-2 py-1 rounded-full font-medium ${
                    activity.status === "resolved" ? "bg-[#86DE8C]/20 text-[#86DE8C]" : "bg-[#EF8563]/20 text-[#EF8563]"
                  }`}
                >
                  {activity.status}
                </span>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
