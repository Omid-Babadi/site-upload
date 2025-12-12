"use client"
import { useState } from "react"
import { Check, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
const plans = [
  {
    name: "رایگان",
    description: "مناسب برای امتحان کردن پلتفرم ما",
    monthlyPrice: 0,
    annualPrice: 0,
    features: ["تا ۳ پروژه", "تحلیل‌های پایه", "پشتیبانی جامعه", "۱ گیگابایت فضای ذخیره‌سازی", "دسترسی به API"],
    cta: "شروع رایگان",
    popular: false,
  },
  {
    name: "حرفه‌ای",
    description: "برای تیم‌ها و کسب‌وکارهای در حال رشد",
    monthlyPrice: 29,
    annualPrice: 23,
    features: [
      "پروژه‌های نامحدود",
      "تحلیل‌های پیشرفته",
      "پشتیبانی اولویت‌دار",
      "۵۰ گیگابایت فضای ذخیره‌سازی",
      "دسترسی به API",
      "ادغام‌های سفارشی",
      "همکاری تیمی",
    ],
    cta: "شروع کنید",
    popular: true,
  },
  {
    name: "سازمانی",
    description: "برای سازمان‌های بزرگ‌مقیاس",
    monthlyPrice: 99,
    annualPrice: 79,
    features: [
      "همه ویژگی‌های نسخه حرفه‌ای",
      "فضای ذخیره‌سازی نامحدود",
      "پشتیبانی اختصاصی",
      "قراردادهای سفارشی",
      "تضمین SLA",
      "امنیت پیشرفته",
      "SSO و SAML",
      "لاگ‌های حسابرسی",
    ],
    cta: "تماس با فروش",
    popular: false,
  },
]
export function PricingCards() {
  const [isAnnual, setIsAnnual] = useState(false)
  return (
    <section className="px-6 py-16 lg:px-12 lg:py-24" aria-labelledby="pricing-plans-heading">
      <h2 id="pricing-plans-heading" className="sr-only">
        پلن‌های قیمت‌گذاری
      </h2>
      <div className="grid gap-6 lg:grid-cols-3 max-w-6xl mx-auto">
        {plans.map((plan) => (
          <Card
            key={plan.name}
            className={cn(
              "relative flex flex-col transition-all duration-300 hover:shadow-xl rounded-2xl border-white shadow-md shadow-black/20",
              plan.popular
                ? "border-cyan-500 shadow-cyan-500/10 shadow-lg scale-[1.02] lg:scale-105"
                : "border-white hover:border-cyan-300",
            )}
          >
            {plan.popular && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <Badge className="bg-cyan-500 text-white rounded-full px-3 py-1 text-xs font-medium shadow-lg shadow-cyan-500/30">
                  <Sparkles className="mr-1 h-3 w-3" />
                  محبوب‌ترین
                </Badge>
              </div>
            )}
            <CardHeader className="pb-4">
              <CardTitle className="text-xl font-semibold text-foreground">{plan.name}</CardTitle>
              <CardDescription className="text-muted-foreground">{plan.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-1">
              <div className="mb-6">
                <span className="text-4xl font-bold text-cyan-600">
                  {isAnnual ? plan.annualPrice : plan.monthlyPrice} دلار
                </span>
                <span className="text-muted-foreground ml-1">/ماه</span>
                {isAnnual && plan.monthlyPrice > 0 && (
                  <p className="text-xs text-cyan-500 mt-1">صورتحساب سالانه ({plan.annualPrice * 12} دلار/سال)</p>
                )}
              </div>
              <ul className="space-y-3" role="list" aria-label={`ویژگی‌های پلن ${plan.name}`}>
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-cyan-500 shrink-0 mt-0.5" aria-hidden="true" />
                    <span className="text-sm text-foreground group-hover:text-cyan-600 transition-colors">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter className="pt-6">
              <Button
                className={cn(
                  "w-full rounded-full font-medium transition-all",
                  plan.popular
                    ? "bg-cyan-500 hover:bg-cyan-600 text-white shadow-lg shadow-cyan-500/25"
                    : "bg-foreground text-background hover:bg-cyan-600",
                )}
                size="lg"
              >
                {plan.cta}
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
      {/* CTA سازمانی */}
      <div className="mt-16 text-center max-w-2xl mx-auto">
        <div className="rounded-2xl border border-cyan-200 bg-cyan-50/30 p-8">
          <h3 className="text-lg font-semibold text-foreground mb-2">نیاز به راه‌حل سفارشی دارید؟</h3>
          <p className="text-muted-foreground text-sm mb-6">
            با تیم فروش ما تماس بگیرید تا قیمت‌گذاری سفارشی، پشتیبانی اختصاصی و ویژگی‌های سازمانی متناسب با سازمان شما ارائه دهیم.
          </p>
          <Button variant="outline" className="rounded-full px-6 border-cyan-300 text-cyan-600 hover:bg-cyan-50">
            گفتگو با فروش
          </Button>
        </div>
      </div>
    </section>
  )
}