import { SplitView } from "@/app/(home)/_components/split-view"

export default function TextEditor() {
  return (
    <main className="min-h-screen bg-background p-6 md:p-10">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-3 h-3 rounded-full bg-primary" />
            <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider">
              محیط توسعه
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2 text-balance">کد و نمایش زنده</h1>
          <p className="text-muted-foreground max-w-lg">
            یک رابط مدرن با حالت نمای دوگانه؛ شامل ادیتور مشابه VS Code و بخش پیش‌نمایش زنده. 
            برای تغییر اندازه، نوار میانی را بکشید.
          </p>
        </div>

        {/* Split View Component */}
        <SplitView />

        {/* Footer */}
        <div className="mt-6 flex items-center justify-between text-xs text-muted-foreground font-mono">
          <span>ساخته‌شده با Next.js</span>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500" />
              همه سیستم‌ها فعال و پایدار
            </span>
          </div>
        </div>
      </div>
    </main>
  )
}
