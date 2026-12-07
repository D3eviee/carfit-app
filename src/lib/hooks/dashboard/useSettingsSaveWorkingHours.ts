'use client'
import { updateBusinessWorkingHours } from "@/actions/dashboard/settings/actions"
import { WorkingDay } from "@/lib/schema"
import { useActionMutation } from "./useActionMutation"
import { SETTINGS_WORKING_HOURS_QUERY_KEY } from "./useSettingsWorkingHours"

export const useSettingsSaveWorkingHours = () =>
  useActionMutation<WorkingDay[]>(updateBusinessWorkingHours, [SETTINGS_WORKING_HOURS_QUERY_KEY])