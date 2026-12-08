'use client'
import { CLIENT_PROFILE_QUERY_KEY } from "./useClientProfileData"
import { useActionMutation } from "../../dashboard/useActionMutation"
import { uploadNewClientProfileImage } from "@/actions/client/profile/actions"

export const useClientProfilePhotoUpload = () =>
  useActionMutation<FormData>(uploadNewClientProfileImage, [CLIENT_PROFILE_QUERY_KEY], { closeModal: false })