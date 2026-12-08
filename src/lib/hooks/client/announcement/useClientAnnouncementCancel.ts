'use client'
import { useActionMutation } from "../../dashboard/useActionMutation"
import { cancelAnnouncement } from "@/actions/client/announcments/actions"
import { CLIENT_ANNOUNCEMENTS_QUERY_KEY } from "./useClientAnnouncements"

export const useClientAnnouncementCancel = () =>
  useActionMutation<string>(cancelAnnouncement, [CLIENT_ANNOUNCEMENTS_QUERY_KEY, CLIENT_ANNOUNCEMENTS_QUERY_KEY])