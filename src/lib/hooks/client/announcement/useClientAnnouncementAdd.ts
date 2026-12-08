'use client'
import { Announcement } from "@/lib/schema"
import { CLIENT_ANNOUNCEMENTS_QUERY_KEY } from "./useClientAnnouncements"
import { addNewAnnouncement } from "@/actions/client/announcments/actions"
import { useActionMutation } from "../../dashboard/useActionMutation"

export const useClientAnnouncementAdd = () =>
  useActionMutation<Announcement>(addNewAnnouncement, [CLIENT_ANNOUNCEMENTS_QUERY_KEY])