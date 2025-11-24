"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { ArrowLeft, Send } from "lucide-react"

export default function ReportIncorrectPage() {
  const router = useRouter()
  const [reason, setReason] = useState("")
  const [feedback, setFeedback] = useState("")

  const handleSubmit = () => {
    // Submit feedback
    router.push("/dashboard")
  }

  return (
    <div className="min-h-screen bg-[#F0F0F0] pb-20">
      {/* Header */}
      <div className="bg-[#16315E] text-white p-6 flex items-center gap-4">
        <button onClick={() => router.back()}>
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-xl font-bold">Report Incorrect AI Detection</h1>
      </div>

      <div className="p-6 space-y-6">
        {/* Info Card */}
        <Card className="p-4 bg-[#EF8563]/10 border-[#EF8563]">
          <p className="text-sm text-[#333333]">
            Help us improve AI accuracy by reporting incorrect detections. Your feedback is valuable!
          </p>
        </Card>

        {/* Error Preview */}
        <Card className="overflow-hidden">
          <img src="/construction-site-image.jpg" alt="Reported error" className="w-full aspect-video object-cover" />
          <div className="p-4">
            <p className="font-semibold text-[#333333]">Concrete Surface Crack</p>
            <p className="text-sm text-[#333333]/60 mt-1">Floor 12, Section B</p>
          </div>
        </Card>

        {/* Reason Selection */}
        <div className="space-y-3">
          <Label className="text-[#333333] font-semibold">Why is this incorrect?</Label>
          <RadioGroup value={reason} onValueChange={setReason}>
            <div className="flex items-center space-x-2 bg-white p-4 rounded-lg">
              <RadioGroupItem value="not-error" id="not-error" />
              <Label htmlFor="not-error" className="text-[#333333] cursor-pointer flex-1">
                This is not an error
              </Label>
            </div>
            <div className="flex items-center space-x-2 bg-white p-4 rounded-lg">
              <RadioGroupItem value="wrong-type" id="wrong-type" />
              <Label htmlFor="wrong-type" className="text-[#333333] cursor-pointer flex-1">
                Wrong error type
              </Label>
            </div>
            <div className="flex items-center space-x-2 bg-white p-4 rounded-lg">
              <RadioGroupItem value="wrong-location" id="wrong-location" />
              <Label htmlFor="wrong-location" className="text-[#333333] cursor-pointer flex-1">
                Wrong location marked
              </Label>
            </div>
            <div className="flex items-center space-x-2 bg-white p-4 rounded-lg">
              <RadioGroupItem value="other" id="other" />
              <Label htmlFor="other" className="text-[#333333] cursor-pointer flex-1">
                Other reason
              </Label>
            </div>
          </RadioGroup>
        </div>

        {/* Additional Feedback */}
        <div className="space-y-2">
          <Label htmlFor="feedback" className="text-[#333333] font-semibold">
            Additional Feedback (Optional)
          </Label>
          <Textarea
            id="feedback"
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            placeholder="Provide more details about why this detection is incorrect..."
            className="min-h-[120px] bg-white"
          />
        </div>

        {/* Submit Button */}
        <Button
          onClick={handleSubmit}
          disabled={!reason}
          className="w-full bg-[#EF4343] hover:bg-[#EF4343]/90 text-white h-12 text-base font-semibold"
        >
          <Send className="w-5 h-5 mr-2" />
          Submit Feedback
        </Button>
      </div>
    </div>
  )
}
