'use client'
import { LocationSettings } from "@/lib/schema"
import { useSettingsMutation } from "./useSettingsMutation"
import { SETTINGS_BUSINESS_QUERY_KEY } from "./useSettingsBusinessData"
import { updateBusinessLocation } from "@/actions/dashboard/settings/actions"

export const useSettingUpdateLocation = () =>
  useSettingsMutation<LocationSettings>(updateBusinessLocation, [SETTINGS_BUSINESS_QUERY_KEY])