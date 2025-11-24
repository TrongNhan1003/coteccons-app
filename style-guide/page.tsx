"use client"

import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft } from "lucide-react"

export default function StyleGuidePage() {
  const router = useRouter()

  return (
    <div className="min-h-screen bg-[#F0F0F0] pb-20">
      {/* Header */}
      <div className="bg-[#16315E] text-white p-6 flex items-center gap-4">
        <button onClick={() => router.back()}>
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-xl font-bold">Style Guide</h1>
      </div>

      <div className="p-6 space-y-8">
        {/* Colors */}
        <section>
          <h2 className="text-lg font-bold text-[#333333] mb-4">Brand Colors</h2>
          <div className="grid grid-cols-2 gap-4">
            <Card className="p-4">
              <div className="w-full h-20 bg-[#16315E] rounded-lg mb-3"></div>
              <p className="font-semibold text-[#333333]">Navy Blue</p>
              <p className="text-sm text-[#333333]/60">#16315E</p>
              <p className="text-xs text-[#333333]/60 mt-1">Primary</p>
            </Card>
            <Card className="p-4">
              <div className="w-full h-20 bg-[#EF4343] rounded-lg mb-3"></div>
              <p className="font-semibold text-[#333333]">Coteccons Red</p>
              <p className="text-sm text-[#333333]/60">#EF4343</p>
              <p className="text-xs text-[#333333]/60 mt-1">Accent</p>
            </Card>
            <Card className="p-4">
              <div className="w-full h-20 bg-[#EF8563] rounded-lg mb-3"></div>
              <p className="font-semibold text-[#333333]">Warning Orange</p>
              <p className="text-sm text-[#333333]/60">#EF8563</p>
              <p className="text-xs text-[#333333]/60 mt-1">Warning</p>
            </Card>
            <Card className="p-4">
              <div className="w-full h-20 bg-[#86DE8C] rounded-lg mb-3"></div>
              <p className="font-semibold text-[#333333]">Success Green</p>
              <p className="text-sm text-[#333333]/60">#86DE8C</p>
              <p className="text-xs text-[#333333]/60 mt-1">Success</p>
            </Card>
            <Card className="p-4">
              <div className="w-full h-20 bg-[#F0F0F0] rounded-lg mb-3 border border-[#333333]/20"></div>
              <p className="font-semibold text-[#333333]">Light Gray</p>
              <p className="text-sm text-[#333333]/60">#F0F0F0</p>
              <p className="text-xs text-[#333333]/60 mt-1">Background</p>
            </Card>
            <Card className="p-4">
              <div className="w-full h-20 bg-[#333333] rounded-lg mb-3"></div>
              <p className="font-semibold text-[#333333]">Text Black</p>
              <p className="text-sm text-[#333333]/60">#333333</p>
              <p className="text-xs text-[#333333]/60 mt-1">Text</p>
            </Card>
          </div>
        </section>

        {/* Typography */}
        <section>
          <h2 className="text-lg font-bold text-[#333333] mb-4">Typography</h2>
          <Card className="p-5 space-y-4">
            <div>
              <p className="text-xs text-[#333333]/60 mb-2">Font Family</p>
              <p className="text-2xl font-bold text-[#333333]">Lexend Deca</p>
            </div>
            <div className="space-y-2">
              <p className="text-2xl font-bold text-[#333333]">Heading Bold 24px</p>
              <p className="text-xl font-semibold text-[#333333]">Subheading Semibold 20px</p>
              <p className="text-base font-medium text-[#333333]">Body Medium 16px</p>
              <p className="text-sm text-[#333333]">Body Regular 14px</p>
              <p className="text-xs text-[#333333]/60">Caption 12px</p>
            </div>
          </Card>
        </section>

        {/* Buttons */}
        <section>
          <h2 className="text-lg font-bold text-[#333333] mb-4">Buttons</h2>
          <Card className="p-5 space-y-3">
            <Button className="w-full bg-[#16315E] hover:bg-[#16315E]/90 text-white">Primary Button</Button>
            <Button className="w-full bg-[#EF4343] hover:bg-[#EF4343]/90 text-white">Accent Button</Button>
            <Button variant="outline" className="w-full border-[#16315E] text-[#16315E] bg-transparent">
              Secondary Button
            </Button>
            <Button variant="outline" className="w-full bg-transparent" disabled>
              Disabled Button
            </Button>
          </Card>
        </section>

        {/* Input Fields */}
        <section>
          <h2 className="text-lg font-bold text-[#333333] mb-4">Input Fields</h2>
          <Card className="p-5 space-y-3">
            <Input placeholder="Default input" className="bg-white" />
            <Input placeholder="Focused input" className="bg-white" />
            <Input placeholder="Error input" className="bg-white border-[#EF4343]" />
          </Card>
        </section>

        {/* Badges */}
        <section>
          <h2 className="text-lg font-bold text-[#333333] mb-4">Badges</h2>
          <Card className="p-5">
            <div className="flex flex-wrap gap-2">
              <Badge className="bg-[#EF4343] text-white">High</Badge>
              <Badge className="bg-[#EF8563] text-white">Medium</Badge>
              <Badge className="bg-[#86DE8C] text-[#333333]">Low</Badge>
              <Badge className="bg-[#16315E] text-white">Info</Badge>
            </div>
          </Card>
        </section>

        {/* Cards */}
        <section>
          <h2 className="text-lg font-bold text-[#333333] mb-4">Cards</h2>
          <Card className="p-5">
            <h3 className="font-semibold text-[#333333] mb-2">Card Title</h3>
            <p className="text-sm text-[#333333]/80">
              This is a standard card component with white background and subtle shadow.
            </p>
          </Card>
        </section>
      </div>
    </div>
  )
}
