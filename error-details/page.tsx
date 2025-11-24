"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, Save } from "lucide-react"

export default function ErrorDetailsPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    dateDetected: new Date().toISOString().split("T")[0],
    errorType: "",
    location: "",
    description: "",
    severityLevel: "",
    suggestedFix: "",
    resolutionStatus: "not-resolved",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Save form data
    router.push("/error-summary")
  }

  return (
    <div className="min-h-screen bg-[#F0F0F0] pb-20">
      {/* Header */}
      <div className="bg-[#16315E] text-white p-6 flex items-center gap-4">
        <button onClick={() => router.back()}>
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-xl font-bold">Error Details</h1>
      </div>

      <form onSubmit={handleSubmit} className="p-6 space-y-6">
        {/* Image Preview with Markers */}
        <Card className="overflow-hidden">
          <img src="/construction-concrete-wall-with-crack-highlighted-.jpg" alt="Error detection" className="w-full aspect-[4/3] object-cover" />
        </Card>

        {/* Form Fields */}
        <div className="space-y-4">
          {/* Date Detected */}
          <div className="space-y-2">
            <Label htmlFor="dateDetected" className="text-[#333333] font-semibold">
              Date Detected
            </Label>
            <Input
              id="dateDetected"
              type="date"
              value={formData.dateDetected}
              onChange={(e) => setFormData({ ...formData, dateDetected: e.target.value })}
              className="bg-white"
            />
          </div>

          {/* Error Type */}
          <div className="space-y-2">
            <Label htmlFor="errorType" className="text-[#333333] font-semibold">
              Error Type
            </Label>
            <Select
              value={formData.errorType}
              onValueChange={(value) => setFormData({ ...formData, errorType: value })}
            >
              <SelectTrigger className="bg-white">
                <SelectValue placeholder="Select error type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="structural">Structural Defect</SelectItem>
                <SelectItem value="reinforcement">Reinforcement Issue</SelectItem>
                <SelectItem value="alignment">Alignment Error</SelectItem>
                <SelectItem value="surface">Surface Defect</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Location */}
          <div className="space-y-2">
            <Label htmlFor="location" className="text-[#333333] font-semibold">
              Location
            </Label>
            <Input
              id="location"
              type="text"
              placeholder="e.g., Floor 12, Section B, Grid C3"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              className="bg-white"
            />
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description" className="text-[#333333] font-semibold">
              Description
            </Label>
            <Textarea
              id="description"
              placeholder="Describe the error in detail..."
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="min-h-[100px] bg-white"
            />
          </div>

          {/* Severity Level */}
          <div className="space-y-2">
            <Label htmlFor="severityLevel" className="text-[#333333] font-semibold">
              Severity Level
            </Label>
            <Select
              value={formData.severityLevel}
              onValueChange={(value) => setFormData({ ...formData, severityLevel: value })}
            >
              <SelectTrigger className="bg-white">
                <SelectValue placeholder="Select severity level" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="low">Low</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Suggested Fix */}
          <div className="space-y-2">
            <Label htmlFor="suggestedFix" className="text-[#333333] font-semibold">
              Suggested Fix
            </Label>
            <Textarea
              id="suggestedFix"
              placeholder="Describe the recommended solution..."
              value={formData.suggestedFix}
              onChange={(e) => setFormData({ ...formData, suggestedFix: e.target.value })}
              className="min-h-[100px] bg-white"
            />
          </div>

          {/* Resolution Status */}
          <div className="space-y-3">
            <Label className="text-[#333333] font-semibold">Resolution Status</Label>
            <RadioGroup
              value={formData.resolutionStatus}
              onValueChange={(value) => setFormData({ ...formData, resolutionStatus: value })}
            >
              <div className="flex items-center space-x-2 bg-white p-4 rounded-lg">
                <RadioGroupItem value="resolved" id="resolved" />
                <Label htmlFor="resolved" className="text-[#333333] cursor-pointer flex-1">
                  Resolved
                </Label>
              </div>
              <div className="flex items-center space-x-2 bg-white p-4 rounded-lg">
                <RadioGroupItem value="not-resolved" id="not-resolved" />
                <Label htmlFor="not-resolved" className="text-[#333333] cursor-pointer flex-1">
                  Not Resolved
                </Label>
              </div>
            </RadioGroup>
          </div>
        </div>

        {/* Submit Button */}
        <Button
          type="submit"
          className="w-full bg-[#16315E] hover:bg-[#16315E]/90 text-white h-12 text-base font-semibold"
        >
          <Save className="w-5 h-5 mr-2" />
          Save & Update
        </Button>
      </form>
    </div>
  )
}
