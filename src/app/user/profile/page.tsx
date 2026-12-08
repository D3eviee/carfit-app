'use client'
import { Spinner } from "@/components/spinner";
import { Error } from "@/components/error";
import { ProfileHeader } from "@/components/user/profile/ProfileHeader";
import { ProfileSecurity } from "@/components/user/profile/ProfileSecurity";
import { ProfileData } from "@/components/user/profile/ProfileData";
import { ProfileDeleteProfileButton } from "@/components/user/profile/ProfileDeleteProfileButton";
import { ProfileCars } from "@/components/user/profile/ProfileCars";
import { useClientProfileData } from "@/lib/hooks/client/profile/useClientProfileData";

export default function ClientProfile(){
  const {data:userProfileData, status:userProfileDataStatus} = useClientProfileData()
  if (userProfileDataStatus === "pending") return <div className="flex pt-20"><Spinner color="#000"/></div>
  if(userProfileDataStatus == "error") return <Error/>

  const { image, name, createdAt, cars } = userProfileData;
  const headerData = { image, name, createdAt };

  return (
    <div className="w-full h-full pb-4  flex flex-col gap-5 px-4 sm:px-[100px] md:px-[150px] lg:px-[300px]">
      <ProfileHeader headerData={headerData}/>  
      <div className="flex flex-col lg:flex-row gap-5">
        <div className="w-full lg:w-2/3 flex flex-col gap-5">     
          <ProfileData userData={userProfileData}/>
          <ProfileSecurity/>
          <div className="w-full hidden lg:block">
            <ProfileDeleteProfileButton/>
          </div>     
        </div>
        <div className="w-full lg:w-1/3 flex flex-col">
          <ProfileCars userCars={cars}/>
          <div className="w-full lg:hidden">
            <ProfileDeleteProfileButton/>
          </div>
        </div>
      </div>  
    </div>
  )
}