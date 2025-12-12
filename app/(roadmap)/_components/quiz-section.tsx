"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { CheckCircle2, XCircle, RotateCcw, Trophy, Brain, Zap, Target, ArrowRight, ArrowLeft } from "lucide-react"

interface Question {
  question: string
  options: string[]
  correct: number
}

interface QuizSectionProps {
  questions: Question[]
  title: string
}

export function QuizSection({ questions, title }: QuizSectionProps) {
  const [started, setStarted] = useState(false)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [showResult, setShowResult] = useState(false)
  const [score, setScore] = useState(0)
  const [answers, setAnswers] = useState<(number | null)[]>(new Array(questions.length).fill(null))
  const [quizComplete, setQuizComplete] = useState(false)

  const handleAnswer = (index: number) => {
    if (showResult) return
    setSelectedAnswer(index)
    const newAnswers = [...answers]
    newAnswers[currentQuestion] = index
    setAnswers(newAnswers)
  }

  const handleSubmit = () => {
    if (selectedAnswer === null) return
    setShowResult(true)
    if (selectedAnswer === questions[currentQuestion].correct) {
      setScore((prev) => prev + 1)
    }
  }

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((prev) => prev + 1)
      setSelectedAnswer(answers[currentQuestion + 1])
      setShowResult(answers[currentQuestion + 1] !== null)
    } else {
      setQuizComplete(true)
    }
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion((prev) => prev - 1)
      setSelectedAnswer(answers[currentQuestion - 1])
      setShowResult(answers[currentQuestion - 1] !== null)
    }
  }

  const handleRestart = () => {
    setCurrentQuestion(0)
    setSelectedAnswer(null)
    setShowResult(false)
    setScore(0)
    setAnswers(new Array(questions.length).fill(null))
    setQuizComplete(false)
    setStarted(false)
  }

  const question = questions[currentQuestion]
  const percentage = Math.round((score / questions.length) * 100)

  if (!started) {
    return (
      <div className="mb-16">
    <div className="border border-gray-200 rounded-3xl bg-white overflow-hidden shadow-[8px_8px_20px_rgba(0,0,0,0.25)]">
          {/* عناصر تزئینی */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-cyan-500/5 rounded-full translate-y-1/2 -translate-x-1/2" />

          <div className="relative p-8 md:p-12">
            <div className="flex flex-col md:flex-row md:items-center gap-8">
              <div className="flex-1">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-cyan-500/10 rounded-full text-sm font-medium text-cyan-600 mb-4">
                  <Brain className="w-4 h-4" />
                  بررسی دانش
                </div>

                <h2 className="text-3xl font-bold text-black mb-3 text-right">دانش {title} خود را محک بزنید</h2>
                <p className="text-gray-500 leading-relaxed mb-6 text-right">
                  با {questions.length} سوال که مفاهیم کلیدی این نقشه راه را پوشش می‌دهند، خود را به چالش بکشید. درک خود را پیگیری کنید و حوزه‌های نیاز به بهبود را شناسایی کنید.
                </p>

                <div className="flex flex-wrap gap-4 mb-8">
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <div className="w-8 h-8 bg-white border border-gray-200 rounded-lg flex items-center justify-center">
                      <Target className="w-4 h-4 text-cyan-500" />
                    </div>
                    <span>{questions.length} سوال</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <div className="w-8 h-8 bg-white border border-gray-200 rounded-lg flex items-center justify-center">
                      <Zap className="w-4 h-4 text-cyan-500" />
                    </div>
                    <span>~۵ دقیقه</span>
                  </div>
                </div>

                <Button
                  onClick={() => setStarted(true)}
                  className="gap-2 bg-black text-white hover:bg-black/90 h-12 px-8"
                >
                  شروع آزمون
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>

              {/* قسمت تصویر */}
              <div className="hidden md:flex items-center justify-center w-64 h-64">
                <div className="relative">
                  <div className="w-32 h-32 bg-cyan-500/10 rounded-2xl rotate-12 absolute top-4 left-4" />
                  <div className="w-32 h-32 bg-cyan-500/20 rounded-2xl -rotate-6 relative flex items-center justify-center">
                    <Brain className="w-12 h-12 text-cyan-500" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (quizComplete) {
    return (
      <div className="mb-16">
        <div className="relative overflow-hidden border border-gray-200 rounded-2xl bg-white">
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-transparent" />

          <div className="relative p-8 md:p-12 text-center">
            <div
              className={cn(
                "w-24 h-24 rounded-full mx-auto mb-6 flex items-center justify-center",
                percentage >= 70 ? "bg-cyan-500/10" : percentage >= 40 ? "bg-yellow-500/10" : "bg-red-500/10",
              )}
            >
              <Trophy
                className={cn(
                  "h-12 w-12",
                  percentage >= 70 ? "text-cyan-500" : percentage >= 40 ? "text-yellow-500" : "text-red-500",
                )}
              />
            </div>

            <h3 className="text-3xl font-bold text-black mb-2">
              {percentage >= 70 ? "عالی بود!" : percentage >= 40 ? "تلاش خوبی بود!" : "به یادگیری ادامه دهید!"}
            </h3>

            <p className="text-5xl font-bold text-cyan-500 mb-2">
              {score}/{questions.length}
            </p>
            <p className="text-gray-500 mb-8">
              شما {percentage}% در آزمون {title} کسب کردید
            </p>

            {/* تجزیه امتیاز */}
            <div className="max-w-md mx-auto mb-8">
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-gray-500">پیشرفت امتیاز</span>
                <span className="font-medium text-black">{percentage}%</span>
              </div>
              <div className="w-full h-4 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className={cn(
                    "h-full transition-all duration-1000 rounded-full",
                    percentage >= 70 ? "bg-cyan-500" : percentage >= 40 ? "bg-yellow-500" : "bg-red-500",
                  )}
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>

            {/* شبکه آمار */}
            <div className="grid grid-cols-3 gap-4 max-w-md mx-auto mb-8">
              <div className="bg-gray-50 rounded-xl p-4">
                <p className="text-2xl font-bold text-cyan-500">{score}</p>
                <p className="text-xs text-gray-500">صحیح</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-4">
                <p className="text-2xl font-bold text-red-500">{questions.length - score}</p>
                <p className="text-xs text-gray-500">غلط</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-4">
                <p className="text-2xl font-bold text-black">{questions.length}</p>
                <p className="text-xs text-gray-500">کل</p>
              </div>
            </div>

            <p className="text-sm text-gray-500 mb-8 max-w-sm mx-auto text-right">
              {percentage >= 70
                ? "شما درک محکمی از مفاهیم دارید. به کار عالی خود ادامه دهید!"
                : percentage >= 40
                  ? "شما در حال پیشرفت هستید! موضوعاتی که از دست دادید را مرور کنید و دوباره امتحان کنید."
                  : "تسلیم نشوید! مطالب نقشه راه را مرور کنید و دوباره آزمون را تکرار کنید."}
            </p>

            <Button onClick={handleRestart} className="gap-2 bg-black text-white hover:bg-black/90 h-12 px-8">
              <RotateCcw className="h-4 w-4" />
              تکرار آزمون
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="mb-16">
      <div className="border border-gray-200 rounded-2xl bg-white overflow-hidden">
        {/* هدر */}
        <div className="bg-gray-50 border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-cyan-500/10 rounded-xl flex items-center justify-center">
                <Brain className="w-5 h-5 text-cyan-500" />
              </div>
              <div>
                <p className="text-sm font-medium text-black">بررسی دانش</p>
                <p className="text-xs text-gray-500">
                  سوال {currentQuestion + 1} از {questions.length}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm font-semibold text-cyan-500">{score} صحیح</p>
                <p className="text-xs text-gray-500">از {answers.filter((a) => a !== null).length} پاسخ داده شده</p>
              </div>
            </div>
          </div>
        </div>

        {/* نوار پیشرفت */}
        <div className="w-full h-1 bg-gray-100">
          <div
            className="h-full bg-cyan-500 transition-all duration-300"
            style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
          />
        </div>

        {/* محتوای سوال */}
        <div className="p-6 md:p-8">
          {/* نقاط سوالات */}
          <div className="flex items-center justify-center gap-2 mb-8">
            {questions.map((_, idx) => (
              <button
                key={idx}
                onClick={() => {
                  if (answers[idx] !== null || idx === currentQuestion) {
                    setCurrentQuestion(idx)
                    setSelectedAnswer(answers[idx])
                    setShowResult(answers[idx] !== null)
                  }
                }}
                className={cn(
                  "w-3 h-3 rounded-full transition-all",
                  idx === currentQuestion && "w-8 bg-cyan-500",
                  idx !== currentQuestion &&
                    answers[idx] !== null &&
                    answers[idx] === questions[idx].correct &&
                    "bg-cyan-500",
                  idx !== currentQuestion &&
                    answers[idx] !== null &&
                    answers[idx] !== questions[idx].correct &&
                    "bg-red-400",
                  idx !== currentQuestion && answers[idx] === null && "bg-gray-200",
                )}
              />
            ))}
          </div>

          <h3 className="text-xl font-semibold text-black mb-8 text-center max-w-2xl mx-auto">{question.question}</h3>

          <div className="grid gap-3 max-w-2xl mx-auto mb-8">
            {question.options.map((option, index) => {
              const isSelected = selectedAnswer === index
              const isCorrect = index === question.correct
              const showCorrectness = showResult

              return (
                <button
                  key={index}
                  onClick={() => handleAnswer(index)}
                  disabled={showResult}
                  className={cn(
                    "w-full text-right p-5 rounded-xl border-2 transition-all duration-200",
                    "flex items-center justify-between gap-4 group",
                    !showResult && !isSelected && "border-gray-200 bg-white hover:border-cyan-500 hover:bg-cyan-500/5",
                    !showResult && isSelected && "border-cyan-500 bg-cyan-500/10",
                    showCorrectness && isCorrect && "border-cyan-500 bg-cyan-500/10",
                    showCorrectness && isSelected && !isCorrect && "border-red-400 bg-red-50",
                  )}
                >
                  <div className="flex items-center gap-4">
                    {showCorrectness && isCorrect && <CheckCircle2 className="h-6 w-6 text-cyan-500 flex-shrink-0" />}
                    {showCorrectness && isSelected && !isCorrect && (
                      <XCircle className="h-6 w-6 text-red-400 flex-shrink-0" />
                    )}
                    <span
                      className={cn(
                        "font-medium",
                        showCorrectness && isCorrect && "text-cyan-600",
                        showCorrectness && isSelected && !isCorrect && "text-red-600",
                      )}
                    >
                      {option}
                    </span>
                    <span
                      className={cn(
                        "w-10 h-10 rounded-xl flex items-center justify-center text-sm font-semibold transition-colors",
                        !showResult &&
                          !isSelected &&
                          "bg-gray-100 text-gray-500 group-hover:bg-cyan-500/20 group-hover:text-cyan-600",
                        !showResult && isSelected && "bg-cyan-500 text-white",
                        showCorrectness && isCorrect && "bg-cyan-500 text-white",
                        showCorrectness && isSelected && !isCorrect && "bg-red-400 text-white",
                      )}
                    >
                      {String.fromCharCode(65 + index)}
                    </span>
                  </div>
                </button>
              )
            })}
          </div>

          {/* ناوبری */}
          <div className="flex items-center justify-between gap-4 max-w-2xl mx-auto">
            <Button
              variant="outline"
              onClick={handlePrevious}
              disabled={currentQuestion === 0}
              className="gap-2 border-gray-200 bg-transparent h-11"
            >
              قبلی
              <ArrowLeft className="h-4 w-4" />
            </Button>

            {!showResult ? (
              <Button
                onClick={handleSubmit}
                disabled={selectedAnswer === null}
                className="gap-2 bg-black text-white hover:bg-black/90 h-11 px-8"
              >
                ثبت پاسخ
              </Button>
            ) : (
              <Button onClick={handleNext} className="gap-2 bg-cyan-500 text-white hover:bg-cyan-600 h-11 px-8">
                {currentQuestion === questions.length - 1 ? "مشاهده نتایج" : "سوال بعدی"}
                <ArrowRight className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}