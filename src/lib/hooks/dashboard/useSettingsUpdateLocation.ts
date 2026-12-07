'use client'
import { LocationSettings } from "@/lib/schema"
import { useActionMutation } from "./useActionMutation"
import { SETTINGS_BUSINESS_QUERY_KEY } from "./useSettingsBusinessData"
import { updateBusinessLocation } from "@/actions/dashboard/settings/actions"

export const useSettingUpdateLocation = () =>
  useActionMutation<LocationSettings>(updateBusinessLocation, [SETTINGS_BUSINESS_QUERY_KEY])