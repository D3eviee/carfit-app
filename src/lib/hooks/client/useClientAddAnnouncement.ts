'use client'
import { Announcement } from "@/lib/schema"
import { CLIENT_ANNOUNCEMENTS_QUERY_KEY } from "./useClientAnnouncements"
import { useActionMutation } from "../dashboard/useActionMutation"
import { addNewAnnouncement } from "@/actions/client/announcments/actions"

export const useClientAddAnnouncement = () =>
  useActionMutation<Announcement>(addNewAnnouncement, [CLIENT_ANNOUNCEMENTS_QUERY_KEY])