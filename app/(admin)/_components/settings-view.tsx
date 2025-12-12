"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Database, Code, Zap, Globe } from "lucide-react"

export function SettingsView() {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground text-right">تنظیمات</h1>
        <p className="text-muted-foreground mt-1 text-right">اتصال پایگاه داده خود را پیکربندی کنید</p>
      </div>

      <div className="bg-card border border-border rounded-lg p-6 space-y-6">
        <div className="flex items-center gap-3 pb-4 border-b border-border">
          <div className="p-2 rounded-md bg-primary/10">
            <Database className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h2 className="font-semibold text-foreground text-right">اتصال پایگاه داده</h2>
            <p className="text-sm text-muted-foreground text-right">آداپتور ORM خود را متصل کنید</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="dbUrl" className="text-right">URL پایگاه داده</Label>
            <Input
              id="dbUrl"
              type="password"
              placeholder="postgresql://user:password@host:5432/database"
              className="bg-input font-mono text-sm text-right"
            />
            <p className="text-xs text-muted-foreground text-right">رشته اتصال پایگاه داده شما</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="adapter" className="text-right">آداپتور ORM</Label>
            <Input
              id="adapter"
              placeholder="prisma | drizzle | typeorm | sequelize"
              className="bg-input text-right"
              defaultValue="In-Memory (دمو)"
              disabled
            />
            <p className="text-xs text-muted-foreground text-right">lib/store.ts را با پیاده‌سازی ORM خود جایگزین کنید</p>
          </div>
        </div>

        <Button className="w-full">
          <Zap className="h-4 w-4 mr-2" />
          تست اتصال
        </Button>
      </div>

      <div className="bg-card border border-border rounded-lg p-6 space-y-4">
        <div className="flex items-center gap-3 pb-4 border-b border-border">
          <div className="p-2 rounded-md bg-primary/10">
            <Code className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h2 className="font-semibold text-foreground text-right">راهنمای یکپارچه‌سازی</h2>
            <p className="text-sm text-muted-foreground text-right">نحوه اتصال پایگاه داده شما</p>
          </div>
        </div>

        <div className="space-y-3 text-sm">
          <p className="text-muted-foreground text-right">
            این پنل مدیریت به گونه‌ای طراحی شده که با هر ORM کار کند. برای اتصال پایگاه داده خود:
          </p>
          <ol className="list-decimal list-inside space-y-2 text-muted-foreground text-right">
            <li>
              رابط <code className="text-primary bg-secondary px-1 rounded">ORMAdapter</code> را در{" "}
              <code className="text-primary bg-secondary px-1 rounded">lib/types.ts</code> پیاده‌سازی کنید
            </li>
            <li>
              <code className="text-primary bg-secondary px-1 rounded">InMemoryAdapter</code> را در{" "}
              <code className="text-primary bg-secondary px-1 rounded">lib/store.ts</code> جایگزین کنید
            </li>
            <li>
              نمونه آداپتور خود را به عنوان <code className="text-primary bg-secondary px-1 rounded">db</code> صادر کنید
            </li>
          </ol>
        </div>

        <pre className="text-xs font-mono text-muted-foreground bg-secondary/50 p-4 rounded-lg overflow-x-auto text-right">
          {`// نمونه آداپتور Prisma
import { PrismaClient } from '@prisma/client'

class PrismaAdapter implements ORMAdapter {
  private prisma = new PrismaClient()
  
  async getModels() {
    // با استفاده از Prisma پیاده‌سازی کنید
  }
  
  // ... دیگر متدها را پیاده‌سازی کنید
}

export const db = new PrismaAdapter()`}
        </pre>
      </div>

      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-md bg-primary/10">
            <Globe className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h2 className="font-semibold text-foreground text-right">نقاط پایانی API</h2>
            <p className="text-sm text-muted-foreground text-right">
              API REST در دسترس در <code className="text-primary">/api/models</code>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}