'use client'
import { useState } from "react"
import { StarIcon } from "lucide-react"
import TextareaAutosize from "react-textarea-autosize"
import { Spinner } from "@/components/spinner"
import { AppointmentModalDetailsSectionContainer } from "@/components/modals/AppointmentModalDetailsSectionContainer"

type ReviewValues = { rate: number; title: string; comment: string }

type ClientAppointmentReviewFormProps = {
  sectionTitle: string
  submitLabel: string
  initialValues?: { rate: number | null; title: string; comment: string }
  isPending: boolean
  onSubmit: (values: ReviewValues) => void
}

export const ClientAppointmentReviewForm = ({ sectionTitle, submitLabel, initialValues, isPending, onSubmit }: ClientAppointmentReviewFormProps) => {
  const [rating, setRating] = useState<number | null>(initialValues?.rate ?? null)
  const [title, setTitle] = useState(initialValues?.title ?? "")
  const [comment, setComment] = useState(initialValues?.comment ?? "")

  const handleSubmit = () => {
    if (rating === null) return
    onSubmit({ rate: rating, title, comment })
  }

  return (
    <AppointmentModalDetailsSectionContainer title={sectionTitle}>
      <div className="flex flex-col gap-2">
        <div className="flex flex-row justify-between items-center px-1.5">
          <p className="text-[10px] text-[#888]">Kliknij, aby ocenić</p>
          <div role="radiogroup" aria-label="Ocena" className="flex flex-row gap-1">
            {Array.from({ length: 5 }).map((_, i) => {
              const value = i + 1
              return (
                <button
                  key={value}
                  type="button"
                  role="radio"
                  aria-checked={rating === value}
                  aria-label={`${value} z 5`}
                  onClick={() => setRating(value)}
                  className="hover:cursor-pointer"
                >
                  <StarIcon size={22} strokeWidth={1} color="#08F" fill={rating !== null && value <= rating ? "#08F" : "transparent"} aria-hidden />
                </button>
              )
            })}
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-3 bg-[#F2F2F6] px-3 py-3 rounded-xl">
        <div className="flex flex-row items-start justify-between">
          <label htmlFor="review-title" className="font-semibold text-sm px-3 w-20">Tytuł</label>
          <TextareaAutosize
            id="review-title"
            minRows={1}
            maxRows={6}
            maxLength={100}
            value={title}
            placeholder="Opcjonalnie"
            onChange={(e) => setTitle(e.target.value)}
            className="w-full text-black text-sm font-normal resize-none focus:outline-none caret-[#08F]"
          />
        </div>

        <hr className="h-1 text-[#D4D4D4]" />

        <div className="flex flex-row items-start justify-between">
          <label htmlFor="review-comment" className="font-semibold text-sm px-3 w-20">Opinia</label>
          <TextareaAutosize
            id="review-comment"
            minRows={1}
            maxRows={6}
            maxLength={1000}
            value={comment}
            placeholder="Opcjonalnie"
            onChange={(e) => setComment(e.target.value)}
            className="w-full text-black text-sm font-normal resize-none focus:outline-none caret-[#08F]"
          />
        </div>
      </div>

      <div className="flex justify-end px-1.5">
        <button
          type="button"
          disabled={isPending || rating === null}
          aria-busy={isPending}
          onClick={handleSubmit}
          className="bg-main-black w-fit px-10 py-1.5 text-sm text-[#FFF] rounded-xl disabled:bg-[#888]"
        >
          {isPending ? <Spinner color="#FFF" /> : submitLabel}
        </button>
      </div>
    </AppointmentModalDetailsSectionContainer>
  )
}