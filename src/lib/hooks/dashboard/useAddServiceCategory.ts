'use client'
import { SERVICES_QUERY_KEY } from "@/lib/hooks/useBusinessServices"
import { useActionMutation } from "./useActionMutation"
import { addNewCategory } from "@/actions/dashboard/services/actions"

export const useAddServiceCategory = () => useActionMutation<string>(addNewCategory, [SERVICES_QUERY_KEY])