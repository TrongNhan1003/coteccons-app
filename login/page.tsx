"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Building2, Globe } from "lucide-react"

export default function LoginPage() {
  const router = useRouter()
  const [language, setLanguage] = useState<"en" | "vi">("en")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const translations = {
    en: {
      title: "Welcome to Coteccons AI",
      subtitle: "Construction Error Detection & Reporting",
      email: "Email",
      password: "Password",
      login: "Login",
      forgotPassword: "Forgot Password?",
      language: "Language",
    },
    vi: {
      title: "Chào mừng đến Coteccons AI",
      subtitle: "Phát hiện & Báo cáo Lỗi Xây dựng",
      email: "Email",
      password: "Mật khẩu",
      login: "Đăng nhập",
      forgotPassword: "Quên mật khẩu?",
      language: "Ngôn ngữ",
    },
  }

  const t = translations[language]

  const handleLogin = () => {
    router.push("/dashboard")
  }

  return (
    <div className="min-h-screen bg-[#F0F0F0] dark:bg-gradient-to-b dark:from-[#1A1A1A] dark:to-[#111827] flex flex-col">
      {/* Language Selector */}
      <div className="p-4 flex justify-end">
        <button
          onClick={() => setLanguage(language === "en" ? "vi" : "en")}
          className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white dark:bg-[#2D2D2D] text-[#16315E] dark:text-[#60A5FA] text-sm font-medium"
        >
          <Globe className="w-4 h-4" />
          {language === "en" ? "English" : "Tiếng Việt"}
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 pb-12">
        {/* Logo */}
        <div className="mb-8 flex flex-col items-center">
          <div className="w-20 h-20 bg-[#16315E] rounded-2xl flex items-center justify-center mb-4">
            <Building2 className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-[#16315E] dark:text-[#F9FAFB] text-center mb-2">{t.title}</h1>
          <p className="text-sm text-[#333333] dark:text-[#D1D5DB] text-center">{t.subtitle}</p>
        </div>

        {/* Login Form */}
        <div className="w-full max-w-sm space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email" className="text-[#333333] dark:text-[#F9FAFB] font-medium">
              {t.email}
            </Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-white dark:bg-[#2D2D2D] border-[#F0F0F0] dark:border-[#374151] text-[#333333] dark:text-[#F9FAFB]"
              placeholder="engineer@coteccons.vn"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password" className="text-[#333333] dark:text-[#F9FAFB] font-medium">
              {t.password}
            </Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="bg-white dark:bg-[#2D2D2D] border-[#F0F0F0] dark:border-[#374151] text-[#333333] dark:text-[#F9FAFB]"
              placeholder="••••••••"
            />
          </div>

          <Button
            onClick={handleLogin}
            className="w-full bg-[#16315E] hover:bg-[#16315E]/90 text-white font-semibold h-12"
          >
            {t.login}
          </Button>

          <button className="w-full text-center text-sm text-[#16315E] dark:text-[#60A5FA] font-medium">
            {t.forgotPassword}
          </button>
        </div>
      </div>
    </div>
  )
}
