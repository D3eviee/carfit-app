'use client'
import { SERVICES_QUERY_KEY } from "@/lib/hooks/useBusinessServices"
import { SETTINGS_VISIBILITY_QUERY_KEY } from "./useSettingsVisibiltyCheck"
import { useActionMutation } from "./useActionMutation"
import { deleteCategory } from "@/actions/dashboard/services/actions"

// Its services are archived too → the visibility page's service count changes
export const useDeleteServiceCategory = () =>
  useActionMutation<string>(deleteCategory, [SERVICES_QUERY_KEY, SETTINGS_VISIBILITY_QUERY_KEY])