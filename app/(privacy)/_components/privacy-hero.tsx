export function PrivacyHero() {
  return (
    <section className="pt-32 pb-20 px-6 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Cyan Gradient Circles */}
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-cyan-500/10 to-transparent rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-cyan-500/10 to-transparent rounded-full blur-3xl" />
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="h-full w-full bg-[linear-gradient(90deg,#22d3ee_1px,transparent_1px),linear-gradient(180deg,#22d3ee_1px,transparent_1px)] bg-[size:20px_20px]" />
        </div>
      </div>
      
      <div className="max-w-4xl mx-auto relative">
        {/* Badge */}
        <div className="flex items-center gap-3 mb-6">
          <div className="relative">
            <span className="relative z-10 inline-flex items-center justify-center w-3 h-3 rounded-full bg-cyan-500 animate-pulse" />
            <span className="absolute inset-0 w-3 h-3 rounded-full bg-cyan-500 blur-md" />
          </div>
          <span className="text-sm font-medium tracking-widest uppercase text-cyan-600 bg-cyan-50 px-3 py-1 rounded-full">
            حقوقی
          </span>
        </div>

        {/* Main Title */}
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-foreground mb-8 text-balance">
          سیاست 
          <span className="text-cyan-600 relative">
            <span className="relative z-10"> حفظ حریم خصوصی</span>
            <span className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 to-cyan-300 rounded-full" />
          </span>
        </h1>

        {/* Description */}
        <div className="relative">
          <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed max-w-2xl pl-6 border-r-4 border-cyan-500 pr-4">
            حریم خصوصی شما برای ما اهمیت دارد. این سیاست نحوه 
            <span className="text-cyan-600 font-medium"> جمع‌آوری</span>، 
            <span className="text-cyan-600 font-medium"> استفاده</span> و 
            <span className="text-cyan-600 font-medium"> محافظت</span> از اطلاعات شخصی شما را مشخص می‌کند.
          </p>
          
          {/* Quote Icon */}
          <div className="absolute -left-2 top-0 text-cyan-500 text-4xl">"</div>
        </div>

        {/* Stats */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-gradient-to-br from-cyan-50 to-white border border-cyan-100 rounded-xl p-4">
            <div className="text-2xl font-bold text-cyan-600">۱۰۰٪</div>
            <div className="text-sm text-muted-foreground">شفافیت</div>
          </div>
          <div className="bg-gradient-to-br from-cyan-50 to-white border border-cyan-100 rounded-xl p-4">
            <div className="text-2xl font-bold text-cyan-600">۰</div>
            <div className="text-sm text-muted-foreground">فروش اطلاعات</div>
          </div>
          <div className="bg-gradient-to-br from-cyan-50 to-white border border-cyan-100 rounded-xl p-4">
            <div className="text-2xl font-bold text-cyan-600">۲۴/۷</div>
            <div className="text-sm text-muted-foreground">پشتیبانی</div>
          </div>
          <div className="bg-gradient-to-br from-cyan-50 to-white border border-cyan-100 rounded-xl p-4">
            <div className="text-2xl font-bold text-cyan-600">۷ روز</div>
            <div className="text-sm text-muted-foreground">حذف درخواست</div>
          </div>
        </div>

        {/* Meta Info */}
        <div className="mt-12 flex flex-wrap items-center gap-6 text-sm">
          <div className="flex items-center gap-3 bg-cyan-50 px-4 py-2 rounded-lg">
            <span className="text-cyan-600 font-bold text-lg">→</span>
            <div>
              <span className="text-muted-foreground">آخرین به‌روزرسانی:</span>
              <span className="text-cyan-600 font-medium mr-2"> ۸ دسامبر ۲۰۲۵</span>
            </div>
          </div>
          
          <div className="flex items-center gap-3 bg-cyan-50 px-4 py-2 rounded-lg">
            <span className="text-cyan-600 font-bold text-lg">→</span>
            <div>
              <span className="text-muted-foreground">اثر:</span>
              <span className="text-cyan-600 font-medium mr-2"> فوری</span>
            </div>
          </div>
          
          <div className="flex items-center gap-3 bg-cyan-50 px-4 py-2 rounded-lg">
            <span className="text-cyan-600 font-bold text-lg">→</span>
            <div>
              <span className="text-muted-foreground">نسخه:</span>
              <span className="text-cyan-600 font-medium mr-2"> ۴.۲</span>
            </div>
          </div>
        </div>

        {/* CTA Button */}
        <div className="mt-10">
          <button className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-600 hover:to-cyan-700 text-white font-medium rounded-lg transition-all duration-300 shadow-lg shadow-cyan-200 hover:shadow-cyan-300">
            دریافت نسخه PDF
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}