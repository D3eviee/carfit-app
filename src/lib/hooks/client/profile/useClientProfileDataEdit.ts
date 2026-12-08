'use client'
import { ChangeClientProfileData } from "@/lib/schema"
import { CLIENT_PROFILE_QUERY_KEY } from "./useClientProfileData"
import { useActionMutation } from "../../dashboard/useActionMutation"
import { updateClientProfileData } from "@/actions/client/profile/actions"

export const useClientProfileDataEdit = () =>
  useActionMutation<ChangeClientProfileData>(updateClientProfileData, [CLIENT_PROFILE_QUERY_KEY])