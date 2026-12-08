'use client'
import { AddNewCar } from "@/lib/schema"
import { CLIENT_PROFILE_QUERY_KEY } from "./useClientProfileData"
import { useActionMutation } from "../../dashboard/useActionMutation"
import { CLIENT_CARS_QUERY_KEY } from "./useClientCars"
import { addClientCar } from "@/actions/client/profile/actions"

export const useClientCarAdd = () =>
  useActionMutation<AddNewCar>(addClientCar, [CLIENT_PROFILE_QUERY_KEY, CLIENT_CARS_QUERY_KEY])