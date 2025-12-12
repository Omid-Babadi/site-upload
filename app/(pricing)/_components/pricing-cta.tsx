import { Button } from "@/components/ui/button-color"
import { ArrowRight } from "lucide-react"

export function PricingCTA() {
  return (
    <section className="px-6 py-16 lg:px-12 lg:py-24" aria-labelledby="cta-heading">
      <div className="max-w-4xl mx-auto text-center">
        <div className="relative">
          {/* المان‌های تزئینی */}
          <div
            className="absolute -top-8 left-1/2 -translate-x-1/2 h-24 w-24 rounded-full bg-cyan-500/10 blur-3xl"
            aria-hidden="true"
          />

          <h2
            id="cta-heading"
            className="relative text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl text-balance"
          >
            آماده <span className="text-cyan-600">شروع</span> هستید؟
          </h2>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            به هزاران تیمی که هم‌اکنون از پلتفرم ما برای ساخت محصولات بهتر و سریع‌تر استفاده می‌کنند بپیوندید. 
            <span className="text-cyan-600 font-medium"> امروز</span> دوره آزمایشی رایگان خود را شروع کنید.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <div className="relative inline-block">
            <Button
                size="lg"
                variant="boost"
                glow
                className="rounded-full px-8 text-white group"
            >
                شروع دوره آزمایشی رایگان
                <ArrowRight
                className="mr-2 h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
                />
            </Button>
            </div>

            <Button 
              variant="outline" 
              size="lg" 
              className="rounded-full px-8 border-cyan-300 text-cyan-600 hover:bg-cyan-50"
            >
              زمان‌بندی دمو
            </Button>
          </div>

          <p className="mt-6 text-sm text-muted-foreground">
            نیاز به کارت اعتباری نیست • دوره آزمایشی ۱۴ روزه رایگان • 
            <span className="text-cyan-600 font-medium"> لغو در هر زمان</span>
          </p>
        </div>
      </div>
    </section>
  )
}