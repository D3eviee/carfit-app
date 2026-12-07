'use client'
import { updateBusinessWorkingHours } from "@/actions/dashboard/settings/actions"
import { WorkingDay } from "@/lib/schema"
import { useSettingsMutation } from "./useSettingsMutation"
import { SETTINGS_WORKING_HOURS_QUERY_KEY } from "./useSettingsWorkingHours"

export const useSettingsSaveWorkingHours = () =>
  useSettingsMutation<WorkingDay[]>(updateBusinessWorkingHours, [SETTINGS_WORKING_HOURS_QUERY_KEY])