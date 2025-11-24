"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Camera, Loader2 } from "lucide-react"

export default function CapturePage() {
  const router = useRouter()
  const [analyzing, setAnalyzing] = useState(false)
  const [captured, setCaptured] = useState(false)

  const handleCapture = () => {
    setCaptured(true)
    setAnalyzing(true)
    setTimeout(() => {
      router.push("/error-details")
    }, 4000)
  }

  return (
    <div className="min-h-screen bg-[#F0F0F0] pb-20 flex flex-col">
      {/* Camera Preview */}
      <div className="flex-1 bg-[#333333] relative flex items-center justify-center">
        {captured ? (
          <img
            src="/construction-site-concrete-wall-with-visible-crack.jpg"
            alt="Captured construction site"
            className="w-full h-full object-cover"
          />
        ) : (
          <Camera className="w-20 h-20 text-white/30" />
        )}

        {/* Status Text */}
        {analyzing && (
          <div className="absolute bottom-24 left-0 right-0 flex flex-col items-center gap-2">
            <Loader2 className="w-8 h-8 text-white animate-spin" />
            <p className="text-white text-sm font-medium">AI analyzing (&lt;5s)</p>
          </div>
        )}
      </div>

      {/* Bottom Section */}
      <div className="bg-[#F0F0F0] p-6 space-y-4">
        {/* Capture Button */}
        {!captured && (
          <div className="flex justify-center">
            <Button
              onClick={handleCapture}
              className="w-20 h-20 rounded-full bg-[#16315E] hover:bg-[#16315E]/90 text-white shadow-lg"
            >
              <Camera className="w-8 h-8" />
            </Button>
          </div>
        )}

        {/* Report Incorrect Link */}
        {captured && (
          <div className="text-center">
            <button
              onClick={() => router.push("/report-incorrect")}
              className="text-[#EF4343] text-sm font-medium underline"
            >
              Report Incorrect AI Detection
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
