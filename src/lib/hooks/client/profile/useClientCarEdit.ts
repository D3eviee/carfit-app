'use client'
import { AddNewCar } from "@/lib/schema"
import { CLIENT_PROFILE_QUERY_KEY } from "./useClientProfileData"
import { useActionMutation } from "../../dashboard/useActionMutation"
import { updateClientCar } from "@/actions/client/profile/actions"
import { CLIENT_CARS_QUERY_KEY } from "./useClientCars"

export const useClientCarEdit = (carId: string) =>
  useActionMutation<AddNewCar>((data) => updateClientCar(carId, data), [CLIENT_PROFILE_QUERY_KEY, CLIENT_CARS_QUERY_KEY])