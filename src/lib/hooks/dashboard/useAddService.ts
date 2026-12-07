'use client'
import { AddService } from "@/lib/schema"
import { SERVICES_QUERY_KEY } from "@/lib/hooks/useBusinessServices"
import { SETTINGS_VISIBILITY_QUERY_KEY } from "./useSettingsVisibiltyCheck"
import { useActionMutation } from "./useActionMutation"
import { addNewService } from "@/actions/dashboard/services/actions"

export const useAddService = () =>
  useActionMutation<AddService>(addNewService, [SERVICES_QUERY_KEY, SETTINGS_VISIBILITY_QUERY_KEY])