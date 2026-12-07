'use client'
import { useModalStore } from "@/lib/store"
import { ButtonBack } from "./ButtonBack"

export const ModalButtonBack = () => {
  const closeModal = useModalStore((store) => store.closeModal)
  return <ButtonBack onBackFn={closeModal} />
}