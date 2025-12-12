import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const faqs = [
  {
    question: "آیا می‌توانم در هر زمان پلن خود را تغییر دهم؟",
    answer:
      "بله، شما می‌توانید در هر زمان پلن خود را ارتقا یا کاهش دهید. تغییرات بلافاصله اعمال می‌شوند و ما هرگونه تفاوت در صورتحساب را به صورت متناسب محاسبه می‌کنیم.",
  },
  {
    question: "چه روش‌های پرداختی را می‌پذیرید؟",
    answer:
      "ما تمام کارت‌های اعتباری اصلی (ویزا، مسترکارت، امریکن اکسپرس) را می‌پذیریم، همچنین پی‌پال و حواله بانکی برای مشتریان سازمانی.",
  },
  {
    question: "آیا نسخه آزمایشی رایگان در دسترس است؟",
    answer:
      "پلن رایگان ما به صورت نامحدود بدون نیاز به کارت اعتباری در دسترس است. برای ویژگی‌های حرفه‌ای، ما یک دوره آزمایشی ۱۴ روزه رایگان ارائه می‌دهیم تا بتوانید تمام قابلیت‌ها را قبل از تعهد بررسی کنید.",
  },
  {
    question: "چه اتفاقی می‌افتد وقتی از محدودیت‌های پلن خود فراتر بروم؟",
    answer:
      "ما زمانی که به محدودیت‌های خود نزدیک می‌شوید به شما اطلاع می‌دهیم. می‌توانید پلن خود را ارتقا دهید یا ظرفیت اضافی را در صورت نیاز خریداری کنید. ما هرگز خدمات شما را بدون هشدار معلق نمی‌کنیم.",
  },
  {
    question: "آیا بازپرداخت ارائه می‌دهید؟",
    answer:
      "بله، ما یک تضمین بازگشت وجه ۳۰ روزه برای تمام پلن‌های پولی ارائه می‌دهیم. اگر راضی نیستید، با تیم پشتیبانی ما برای بازپرداخت کامل تماس بگیرید.",
  },
  {
    question: "صورتحساب برای تیم‌ها چگونه کار می‌کند؟",
    answer:
      "پلن‌های تیمی به ازای هر کاربر در ماه صورتحساب می‌شوند. شما فقط برای اعضای فعال تیم پرداخت می‌کنید و می‌توانید در هر زمان صندلی‌ها را اضافه یا حذف کنید.",
  },
]

export function PricingFAQ() {
  return (
    <section className="px-6 py-16 lg:px-12 lg:py-24 bg-cyan-50/30" aria-labelledby="faq-heading">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h2 id="faq-heading" className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            <span className="text-cyan-600">سوالات</span> متداول
          </h2>
          <p className="mt-4 text-muted-foreground">
            همه چیزهایی که باید درباره <span className="text-cyan-600 font-medium">قیمت‌گذاری</span> و پلن‌های ما بدانید.
          </p>
        </div>

        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`} className="border-cyan-200">
              <AccordionTrigger className="text-right text-foreground hover:text-cyan-600 hover:no-underline py-6 group">
                {faq.question}
                <span className="mr-2 text-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  ?
                </span>
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground pb-6 leading-relaxed text-right border-r-4 border-cyan-200 mr-4">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}