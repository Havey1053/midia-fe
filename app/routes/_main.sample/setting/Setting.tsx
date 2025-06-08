import { BasicInformation } from '~/components/setting/elements/BasicInformation'
import { PersonalInformation } from '~/components/setting/elements/PersonalInformation'
import { Button } from '@heroui/react'
import { SettingNavigation } from '~/components/setting/elements/SettingNavigation'

export const Setting = () => {
  return (
    <main className="ml-[20px]">
      <div className="w-full px-4 py-4">
        <div className="flex flex-wrap -mx-2">
          <div className="w-full md:w-1/5 px-2 mb-4">
            <SettingNavigation />
          </div>
          <div className="w-full md:w-4/5 px-2">
            <div className="bg-white rounded-lg">
              <div className="p-0">
                <BasicInformation />
                <hr className="border-gray-300" />
                <PersonalInformation />

                <div className="p-4 flex justify-center items-center gap-3">
                  <Button
                    type="button"
                    className="bg-blue-500 hover:bg-blue-600 text-white text-sm font-semibold"
                  >
                    Submit
                  </Button>
                  <a href="#" className="text-blue-500 no-underline text-sm">
                    Temporarily deactivate my account
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
