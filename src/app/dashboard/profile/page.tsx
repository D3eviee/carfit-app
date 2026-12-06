'use client'
import { Spinner } from "@/components/spinner"
import { Error } from "@/components/error"
import { DashboardProfileDeleteAccountButton } from "@/components/dashboard/profile/DashboardProfileDeleteAccountButton"
import { DashboardProfileHeader } from "@/components/dashboard/profile/DashboardProfileHeader"
import { DashboardProfileData } from "@/components/dashboard/profile/DashboardProfileData"
import { DashboardProfileSecurity } from "@/components/dashboard/profile/DashboardProfileSecurity"
import { useBusinessProfile } from "@/lib/hooks/dashboard/useBusinessProfile"

export default function DashboardProfilePage () {
    const { data: profile, status } = useBusinessProfile()
    if (status === "pending") return <Spinner />
    if (status === "error") return <Error />
    
    return (
        <div className="flex flex-col gap-5 lg:w-4/5 xl:w-[55%]">
            <DashboardProfileHeader image={profile.image} owner={profile.owner} createdAt={profile.createdAt} />
            <DashboardProfileData owner={profile.owner} email={profile.email} phone={profile.phone} />
            <DashboardProfileSecurity />
            <DashboardProfileDeleteAccountButton />
        </div>
    )
}