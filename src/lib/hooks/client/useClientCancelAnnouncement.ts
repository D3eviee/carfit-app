'use client'
import { CLIENT_ANNOUNCEMENTS_QUERY_KEY } from "./useClientAnnouncements"
import { CLIENT_ANNOUNCEMENT_QUERY_KEY } from "./useClientAnnouncement"
import { useActionMutation } from "../dashboard/useActionMutation"
import { cancelAnnouncement } from "@/actions/client/announcments/actions"

export const useClientCancelAnnouncement = () =>
  useActionMutation<string>(cancelAnnouncement, [CLIENT_ANNOUNCEMENTS_QUERY_KEY, CLIENT_ANNOUNCEMENT_QUERY_KEY])