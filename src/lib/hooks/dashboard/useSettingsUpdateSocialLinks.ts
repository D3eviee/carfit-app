'use client'
import { BusinessSocialLinks } from "@/lib/schema"
import { useActionMutation } from "./useActionMutation"
import { SETTINGS_BUSINESS_QUERY_KEY } from "./useSettingsBusinessData"
import { updateBusinessSocialMediaLinks } from "@/actions/dashboard/settings/actions"

export const useSettingUpdateSocialLinks = () =>
  useActionMutation<BusinessSocialLinks>(updateBusinessSocialMediaLinks, [SETTINGS_BUSINESS_QUERY_KEY])