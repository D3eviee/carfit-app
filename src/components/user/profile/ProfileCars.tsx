import { AddVehicleButton } from "@/components/buttons/AddVehicleButton"
import { ProfileCarsItem } from "./ProfileCarsItem"
import { ProfileContainerWrapper } from "./ProfileContainerWrapper"
import { ClientCar } from "@/actions/client/profile/actions"

export const ProfileCars = ({ userCars }: { userCars: ClientCar[] }) => {
  return (
    <ProfileContainerWrapper>
      <div className="w-full flex flex-col gap-6">
        <div className="w-full flex justify-between items-center">
          <h2 className="text-main-black font-medium text-xl">Twoje pojazdy</h2>
          <AddVehicleButton />
        </div>

        {userCars.length === 0 ? (
          <p className="text-sm text-main-black font-light text-center pt-6">Brak pojazdów</p>
        ) : (
          <div className="w-full flex flex-col gap-4">
            {userCars.map((car) => (
              <ProfileCarsItem key={car.id} car={car} />
            ))}
          </div>
        )}
      </div>
    </ProfileContainerWrapper>
  )
}