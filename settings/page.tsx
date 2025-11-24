"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { ArrowLeft, User, Globe, Bell, LogOut, ChevronRight, Moon, Sun } from "lucide-react"
import { useTheme } from "@/components/theme-provider"

export default function SettingsPage() {
  const router = useRouter()
  const { theme, setTheme } = useTheme()
  const [language, setLanguage] = useState<"en" | "vi">("en")
  const [notifications, setNotifications] = useState(true)
  const [emailAlerts, setEmailAlerts] = useState(true)

  const translations = {
    en: {
      title: "Settings",
      account: "Account",
      name: "Nguyen Van A",
      email: "engineer@coteccons.vn",
      appearance: "Appearance",
      darkMode: "Dark Mode",
      language: "Language",
      currentLang: "English",
      notifications: "Notifications",
      pushNotif: "Push Notifications",
      emailAlerts: "Email Alerts",
      about: "About",
      version: "Version 1.0.0",
      logout: "Logout",
    },
    vi: {
      title: "Cài đặt",
      account: "Tài khoản",
      name: "Nguyễn Văn A",
      email: "engineer@coteccons.vn",
      appearance: "Giao diện",
      darkMode: "Chế độ tối",
      language: "Ngôn ngữ",
      currentLang: "Tiếng Việt",
      notifications: "Thông báo",
      pushNotif: "Thông báo đẩy",
      emailAlerts: "Cảnh báo Email",
      about: "Về ứng dụng",
      version: "Phiên bản 1.0.0",
      logout: "Đăng xuất",
    },
  }

  const t = translations[language]

  return (
    <div className="min-h-screen bg-[#F0F0F0] dark:bg-[#1A1A1A] pb-20">
      {/* Header */}
      <div className="bg-[#16315E] dark:bg-[#16315E] text-white p-6 flex items-center gap-4">
        <button onClick={() => router.back()}>
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-xl font-bold">{t.title}</h1>
      </div>

      <div className="p-6 space-y-6">
        {/* Account Section */}
        <div>
          <h2 className="text-sm font-semibold text-[#333333]/60 dark:text-[#D1D5DB]/60 mb-3 uppercase">{t.account}</h2>
          <Card className="p-5 dark:bg-[#2D2D2D] dark:border-[#374151]">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-[#16315E] flex items-center justify-center">
                <User className="w-8 h-8 text-white" />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-[#333333] dark:text-[#F9FAFB]">{t.name}</p>
                <p className="text-sm text-[#333333]/60 dark:text-[#D1D5DB] mt-1">{t.email}</p>
              </div>
              <ChevronRight className="w-5 h-5 text-[#333333]/40 dark:text-[#D1D5DB]/40" />
            </div>
          </Card>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-[#333333]/60 dark:text-[#D1D5DB]/60 mb-3 uppercase">
            {t.appearance}
          </h2>
          <Card className="p-5 dark:bg-[#2D2D2D] dark:border-[#374151]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {theme === "dark" ? (
                  <Moon className="w-5 h-5 text-[#16315E] dark:text-[#60A5FA]" />
                ) : (
                  <Sun className="w-5 h-5 text-[#16315E]" />
                )}
                <Label htmlFor="dark-mode" className="font-medium text-[#333333] dark:text-[#F9FAFB]">
                  {t.darkMode}
                </Label>
              </div>
              <Switch
                id="dark-mode"
                checked={theme === "dark"}
                onCheckedChange={(checked) => setTheme(checked ? "dark" : "light")}
              />
            </div>
          </Card>
        </div>

        {/* Language Section */}
        <div>
          <h2 className="text-sm font-semibold text-[#333333]/60 dark:text-[#D1D5DB]/60 mb-3 uppercase">
            {t.language}
          </h2>
          <Card className="p-5 dark:bg-[#2D2D2D] dark:border-[#374151]">
            <button
              onClick={() => setLanguage(language === "en" ? "vi" : "en")}
              className="w-full flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <Globe className="w-5 h-5 text-[#16315E] dark:text-[#60A5FA]" />
                <span className="font-medium text-[#333333] dark:text-[#F9FAFB]">{t.currentLang}</span>
              </div>
              <ChevronRight className="w-5 h-5 text-[#333333]/40 dark:text-[#D1D5DB]/40" />
            </button>
          </Card>
        </div>

        {/* Notifications Section */}
        <div>
          <h2 className="text-sm font-semibold text-[#333333]/60 dark:text-[#D1D5DB]/60 mb-3 uppercase">
            {t.notifications}
          </h2>
          <Card className="p-5 space-y-4 dark:bg-[#2D2D2D] dark:border-[#374151]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Bell className="w-5 h-5 text-[#16315E] dark:text-[#60A5FA]" />
                <Label htmlFor="push-notif" className="font-medium text-[#333333] dark:text-[#F9FAFB]">
                  {t.pushNotif}
                </Label>
              </div>
              <Switch id="push-notif" checked={notifications} onCheckedChange={setNotifications} />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Bell className="w-5 h-5 text-[#16315E] dark:text-[#60A5FA]" />
                <Label htmlFor="email-alerts" className="font-medium text-[#333333] dark:text-[#F9FAFB]">
                  {t.emailAlerts}
                </Label>
              </div>
              <Switch id="email-alerts" checked={emailAlerts} onCheckedChange={setEmailAlerts} />
            </div>
          </Card>
        </div>

        {/* About Section */}
        <div>
          <h2 className="text-sm font-semibold text-[#333333]/60 dark:text-[#D1D5DB]/60 mb-3 uppercase">{t.about}</h2>
          <Card className="p-5 dark:bg-[#2D2D2D] dark:border-[#374151]">
            <div className="flex items-center justify-between">
              <span className="font-medium text-[#333333] dark:text-[#F9FAFB]">Coteccons AI</span>
              <span className="text-sm text-[#333333]/60 dark:text-[#D1D5DB]">{t.version}</span>
            </div>
          </Card>
        </div>

        {/* Logout Button */}
        <Button
          onClick={() => router.push("/login")}
          variant="outline"
          className="w-full h-12 text-base font-semibold border-[#EF4343] text-[#EF4343] hover:bg-[#EF4343] hover:text-white dark:border-[#EF4343] dark:text-[#EF4343] dark:hover:bg-[#EF4343] dark:hover:text-white"
        >
          <LogOut className="w-5 h-5 mr-2" />
          {t.logout}
        </Button>
      </div>
    </div>
  )
}
