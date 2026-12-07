'use client'
import { deleteBusinessGalleryImage } from "@/actions/dashboard/settings/actions"
import { useActionMutation } from "./useActionMutation"
import { SETTINGS_GALLERY_QUERY_KEY } from "./useSettingsBusinessImages"
import { SETTINGS_VISIBILITY_QUERY_KEY } from "./useSettingsVisibiltyCheck"

// Toast + refresh gallery and the visibility photo count + close the modal
export const useSettingsDeleteImage = () =>
  useActionMutation<string>(deleteBusinessGalleryImage, [SETTINGS_GALLERY_QUERY_KEY, SETTINGS_VISIBILITY_QUERY_KEY])