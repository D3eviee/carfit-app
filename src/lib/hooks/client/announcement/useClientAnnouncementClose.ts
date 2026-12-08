'use client'
import { useActionMutation } from "../../dashboard/useActionMutation"
import { closeAnnouncement } from "@/actions/client/announcments/actions"
import { CLIENT_ANNOUNCEMENTS_QUERY_KEY } from "./useClientAnnouncements"

export const useClientAnnouncementClose = () =>
  useActionMutation<string>(closeAnnouncement, [CLIENT_ANNOUNCEMENTS_QUERY_KEY, CLIENT_ANNOUNCEMENTS_QUERY_KEY])