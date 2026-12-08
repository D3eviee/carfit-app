'use client'
import { CLIENT_PROFILE_QUERY_KEY } from "./useClientProfileData"
import { useActionMutation } from "../../dashboard/useActionMutation"
import { deleteClientProfileImage } from "@/actions/client/profile/actions"

export const useClientProfilePhotoDelete = () =>
  useActionMutation<void>(() => deleteClientProfileImage(), [CLIENT_PROFILE_QUERY_KEY], { closeModal: false })