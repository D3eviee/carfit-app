'use client'
import { SERVICES_QUERY_KEY } from "@/lib/hooks/useBusinessServices"
import { SETTINGS_VISIBILITY_QUERY_KEY } from "./useSettingsVisibiltyCheck"
import { useActionMutation } from "./useActionMutation"
import { deleteService } from "@/actions/dashboard/services/actions"

export const useDeleteService = () =>
  useActionMutation<string>(deleteService, [SERVICES_QUERY_KEY, SETTINGS_VISIBILITY_QUERY_KEY])