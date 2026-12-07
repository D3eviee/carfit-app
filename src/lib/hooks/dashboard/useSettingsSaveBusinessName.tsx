'use client'
import { BusinessName } from "@/lib/schema"
import { useSettingsMutation } from "./useSettingsMutation"
import { SETTINGS_BUSINESS_QUERY_KEY } from "./useSettingsBusinessData"
import { BUSINESS_PROFILE_QUERY_KEY } from "./useBusinessProfile"
import { editBusinessName } from "@/actions/dashboard/settings/actions"

// The name is also shown in the sidebar → refresh the profile too
export const useSettingsSaveBusinessName = () =>
  useSettingsMutation<BusinessName>(editBusinessName, [SETTINGS_BUSINESS_QUERY_KEY, BUSINESS_PROFILE_QUERY_KEY])