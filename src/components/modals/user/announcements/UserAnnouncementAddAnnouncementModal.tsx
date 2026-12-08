'use client'
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import TextareaAutosize from "react-textarea-autosize"
import { FormError } from "@/components/forms/FormError"
import { Spinner } from "@/components/spinner"
import { Error } from "@/components/error"
import { Announcement, announcementSchema, ANNOUNCEMENT_DESCRIPTION_MAX, ANNOUNCEMENT_PLACE_MAX, ANNOUNCEMENT_TITLE_MAX } from "@/lib/schema"
import { useClientCars } from "@/lib/hooks/client/profile/useClientCars"
import { SERVICES_CATEGORIES } from "@/lib/constants/search"
import { UserAnnouncementModalLabel } from "./UserAnnouncementModalLabel"
import { ExitModalButton } from "../../ExitModalButton"
import { UserAnnouncementModalInput } from "./UserAnnouncementModalInput"
import { useClientAnnouncementAdd } from "@/lib/hooks/client/announcement/useClientAnnouncementAdd"

const SELECT_CLASS =
  "w-full bg-[#F6F7FB] px-2 py-1.5 text-base text-[#191919] rounded-lg border outline-none border-transparent focus:border-[#CCC]"

export const UserAnnouncementAddAnnouncementModal = () => {
  const { register, formState: { errors }, handleSubmit } = useForm<Announcement>({
    resolver: zodResolver(announcementSchema),
    defaultValues: { title: "", category: "", description: "", carId: "", town: "", district: "" },
  })

  const { mutate: addAnnouncement, isPending } = useClientAnnouncementAdd()

  const { data: cars, status } = useClientCars()
  if (status === "pending") return <Spinner />
  if (status === "error") return <Error />

  return (
    <div className="flex flex-col px-6 py-6 bg-white backdrop-blur-[3px] ring-1 ring-white inset-shadow-white rounded-4xl w-[min(48rem,calc(100vw-32px))] space-y-5">
      <h2 className="w-full text-main-black text-center text-sm font-medium py-2">Nowe ogłoszenie</h2>

      <form noValidate className="flex flex-col gap-6" onSubmit={handleSubmit((data) => addAnnouncement(data))}>
        <div className="flex flex-col gap-2.5">
          <UserAnnouncementModalLabel htmlFor="title" labelText="Temat" />
          <UserAnnouncementModalInput
            type="text"
            id="title"
            maxLength={ANNOUNCEMENT_TITLE_MAX}
            placeholder="Np. wymiana opony"
            register={register("title")}
          />
          <FormError error={errors.title?.message} />
        </div>

        <div className="w-full flex flex-row gap-6">
          <div className="w-full flex flex-col gap-2.5">
            <UserAnnouncementModalLabel htmlFor="category" labelText="Kategoria" />
            <select id="category" {...register("category")} className={SELECT_CLASS}>
              <option value="" disabled>Wybierz kategorię</option>
              {SERVICES_CATEGORIES.map((category) => (
                <option key={category.name} value={category.name} className={SELECT_CLASS}>
                  {category.name}
                </option>
              ))}
            </select>
            <FormError error={errors.category?.message} />
          </div>

          <div className="w-full flex flex-col gap-2.5">
            <UserAnnouncementModalLabel htmlFor="car" labelText="Samochód" />
            <select id="car" {...register("carId")} className={SELECT_CLASS}>
              <option value="" disabled>
                {cars.length > 0 ? "Wybierz samochód" : "Brak samochodów – dodaj go w profilu"}
              </option>
              {cars.map((car) => (
                <option key={car.id} value={car.id} className={SELECT_CLASS}>
                  {`${car.brand} - ${car.model} - ${car.year}`}
                </option>
              ))}
            </select>
            <FormError error={errors.carId?.message} />
          </div>
        </div>

        <div className="w-full flex flex-row gap-6">
          <div className="w-full flex flex-col gap-2.5">
            <UserAnnouncementModalLabel htmlFor="town" labelText="Miasto" />
            <UserAnnouncementModalInput type="text" id="town" maxLength={ANNOUNCEMENT_PLACE_MAX} register={register("town")} />
            <FormError error={errors.town?.message} />
          </div>

          <div className="w-full flex flex-col gap-2.5">
            <UserAnnouncementModalLabel htmlFor="district" labelText="Dzielnica" />
            <UserAnnouncementModalInput type="text" id="district" maxLength={ANNOUNCEMENT_PLACE_MAX} register={register("district")} />
            <FormError error={errors.district?.message} />
          </div>
        </div>

        <div className="w-full flex flex-col gap-2.5">
          <UserAnnouncementModalLabel htmlFor="description" labelText="Opis" />
          <TextareaAutosize
            id="description"
            minRows={1}
            maxRows={6}
            maxLength={ANNOUNCEMENT_DESCRIPTION_MAX}
            placeholder="Opisz jakiej usługi potrzebujesz"
            {...register("description")}
            className="w-full bg-[#F6F7FB] text-main-black leading-6 text-sm font-normal resize-none hover:cursor-pointer px-2 py-2.5 rounded-xl border outline-none border-transparent focus:border-[#D4D4D4]"
          />
          <FormError error={errors.description?.message} />
        </div>

        <div className="w-full flex flex-row gap-8">
          <ExitModalButton />
          <button
            type="submit"
            disabled={isPending}
            aria-busy={isPending}
            className="w-full flex text-center justify-center py-2.5 bg-main-black rounded-2xl shadow-bnw-y-small hover:cursor-pointer hover:bg-[#222] active:scale-xs transition duration-75 disabled:cursor-not-allowed"
          >
            {isPending ? <Spinner color="#FFF" /> : <p className="text-white">Dodaj ogłoszenie</p>}
          </button>
        </div>
      </form>
    </div>
  )
}