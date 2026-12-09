'use client'
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Offer, offerSchema } from "@/lib/schema"
import { Spinner } from "@/components/spinner"
import { FormError } from "@/components/forms/FormError"

type OfferFormProps = {
  defaultValue: string
  submitLabel: string
  isPending: boolean
  onSubmit: (data: Offer) => void
}

export const DashboardListingsForm = ({ defaultValue, submitLabel, isPending, onSubmit }: OfferFormProps) => {
  const { register, handleSubmit, formState: { errors } } = useForm<Offer>({
    resolver: zodResolver(offerSchema),
    defaultValues: { offer: defaultValue },
  })

  return (
    <form noValidate className="flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)}>
      <div className="flex flex-col gap-1">
        <label htmlFor="offer" className="sr-only">Twoja oferta</label>
        <textarea
          id="offer"
          rows={8}
          maxLength={1000}
          placeholder="Opisz swoją ofertę – np. cena, dostępny termin, dodatkowe informacje"
          className="w-full bg-[#F6F7FB] px-3 py-2 text-sm text-[#191919] rounded-lg border outline-none border-transparent focus:border-[#CCC]"
          {...register("offer")}
        />
        <FormError error={errors.offer?.message} />
      </div>
      <button
        type="submit"
        disabled={isPending}
        aria-busy={isPending}
        className="w-full flex justify-center bg-[#111] py-3 text-center rounded-xl text-white border text-sm hover:cursor-pointer active:scale-[0.98] disabled:cursor-not-allowed"
      >
        {isPending ? <Spinner color="#FFF" /> : submitLabel}
      </button>
    </form>
  )
}