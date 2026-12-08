'use client'
import { useModalStore } from "@/lib/store"
import { CLIENT_PROFILE_QUERY_KEY } from "./useClientProfileData"
import { useActionMutation } from "../../dashboard/useActionMutation"
import { deleteClientCar } from "@/actions/client/profile/actions"
import { CLIENT_CARS_QUERY_KEY } from "./useClientCars"

export const useClientCarDelete = () => {
  const closeModal = useModalStore((store) => store.closeModal)

  return useActionMutation<string>(deleteClientCar, [CLIENT_PROFILE_QUERY_KEY, CLIENT_CARS_QUERY_KEY], {
    onSuccess: closeModal,
  })
}