'use client'
import { SERVICES_QUERY_KEY } from "@/lib/hooks/useBusinessServices"
import { useActionMutation } from "./useActionMutation"
import { editCategoryName } from "@/actions/dashboard/services/actions"

export const useEditServiceCategory = (categoryId: string) =>
  useActionMutation<string>((categoryName) => editCategoryName(categoryId, categoryName), [SERVICES_QUERY_KEY])