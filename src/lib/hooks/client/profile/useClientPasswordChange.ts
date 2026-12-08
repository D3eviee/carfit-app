'use client'
import { ChangePasswordInput } from "@/lib/schema"
import { useActionMutation } from "../../dashboard/useActionMutation"
import { changeClientPassword } from "@/actions/client/profile/actions"

export const useClientPasswordChange = () => useActionMutation<ChangePasswordInput>(changeClientPassword, [])