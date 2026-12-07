'use client'
import { useState } from "react"
import { SubmitHandler, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { SupportFormSchema, supportFormSchema } from "@/lib/schema"
import { useToastStore } from "@/lib/store"
import { FormError } from "@/components/forms/FormError"
import { SupportLabel } from "@/components/support/SupportLabel"
import { SupportInput, SupportTextarea } from "@/components/support/SupportInput"
import { sendSupportTicket } from "@/actions/support/actions"

const EMPTY_FORM: SupportFormSchema = { name: "", email: "", title: "", content: "" }

export default function Support() {
  const showToast = useToastStore((store) => store.showToast)
  const [error, setError] = useState("")

  const { register, handleSubmit, reset, watch, formState: { errors, isSubmitting } } = useForm<SupportFormSchema>({
    resolver: zodResolver(supportFormSchema),
    defaultValues: EMPTY_FORM,
  })

  const isEmpty = !watch(["name", "email", "title", "content"]).every((value) => value?.trim())

  const onSubmit: SubmitHandler<SupportFormSchema> = async (data) => {
    setError("")
    const response = await sendSupportTicket(data)
    if (!response.success) {
      setError(response.message)
      return
    }
    showToast(response.message, "success")
    reset(EMPTY_FORM)
  }

  return (
    <div className="h-full w-full mt-5 flex flex-col gap-10 md:gap-0 lg:gap-10 xl:flex-row xl:justify-between xl:items-start">
      {/* PAGE HEADINGS */}
      <div className="w-full flex flex-col gap-1 text-pretty">
        <h1 className="text-[#191919] text-2xl font-semibold">Daj nam znać</h1>
        <p className="text-[#191919] text-base font-light">
          Jesteśmy tutaj, aby Ci pomóc! Jeśli masz pytania, napotkałeś problem techniczny lub potrzebujesz wsparcia przy
          korzystaniu z naszego serwisu, skontaktuj się z nami za pomocą formularza kontaktowego lub napisz bezpośrednio na
          nasz adres e-mail: <i>support@car-fit.pl</i>. Odpowiemy tak szybko, jak to możliwe!
        </p>
      </div>

      {/* CONTACT FORM */}
      <div className="w-full flex flex-row items-center justify-center">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="w-full flex flex-col gap-10 sm:w-[380px] lg:w-[450px] sm:px-8 sm:ring-[0.5px] sm:ring-[#D4D4D4] sm:py-8 sm:rounded-3xl sm:shadow-lg"
        >
          <div className="w-full flex flex-col gap-6">
            <div className="flex flex-col gap-2.5">
              <SupportLabel htmlFor="name" labelText="Imię i nazwisko" />
              <SupportInput type="text" id="name" autoComplete="name" {...register("name")} />
              <FormError error={errors.name?.message} />
            </div>

            <div className="flex flex-col gap-2.5">
              <SupportLabel htmlFor="email" labelText="Email" />
              <SupportInput type="email" id="email" autoComplete="email" {...register("email")} />
              <FormError error={errors.email?.message} />
            </div>

            <div className="flex flex-col gap-2.5">
              <SupportLabel htmlFor="title" labelText="Temat" />
              <SupportInput type="text" id="title" {...register("title")} />
              <FormError error={errors.title?.message} />
            </div>

            <div className="flex flex-col gap-2.5">
              <SupportLabel htmlFor="content" labelText="Opis" />
              <SupportTextarea rows={5} id="content" {...register("content")} />
              <FormError error={errors.content?.message} />
            </div>

            <FormError error={error} />
          </div>

          <button
            type="submit"
            disabled={isEmpty || isSubmitting}
            aria-busy={isSubmitting}
            className="w-full text-center font-semibold text-sm py-3 rounded-xl bg-[#242426] shadow-md text-white hover:cursor-pointer hover:bg-[#333333] disabled:bg-[#E0E0E2] disabled:cursor-not-allowed active:scale-105"
          >
            Wyślij
          </button>
        </form>
      </div>
    </div>
  )
}