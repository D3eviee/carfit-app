'use client'
import { BusinessSocialLinks } from "@/lib/schema"
import { useSettingsMutation } from "./useSettingsMutation"
import { SETTINGS_BUSINESS_QUERY_KEY } from "./useSettingsBusinessData"
import { updateBusinessSocialMediaLinks } from "@/actions/dashboard/settings/actions"

export const useSettingUpdateSocialLinks = () =>
  useSettingsMutation<BusinessSocialLinks>(updateBusinessSocialMediaLinks, [SETTINGS_BUSINESS_QUERY_KEY])