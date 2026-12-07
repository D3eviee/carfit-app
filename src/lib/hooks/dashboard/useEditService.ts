'use client'
import { AddService } from "@/lib/schema"
import { SERVICES_QUERY_KEY } from "@/lib/hooks/useBusinessServices"
import { useActionMutation } from "./useActionMutation"
import { editService } from "@/actions/dashboard/services/actions"

export const useEditService = (serviceId: string) =>
  useActionMutation<AddService>((data) => editService(serviceId, data), [SERVICES_QUERY_KEY])