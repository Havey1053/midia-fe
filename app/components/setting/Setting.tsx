import { BasicInformation } from '~/components/setting/elements/BasicInformation'
import { PersonalInformation } from '~/components/setting/elements/PersonalInformation'
import { Button } from '@heroui/react'
import { SettingNavigation } from '~/components/setting/elements/SettingNavigation'

export const Setting = () => {
  return (
    <main className="px-4 py-4 md:px-8 lg:px-8 dark:bg-gray-900 min-h-screen">
      <div className="w-full px-4 py-4">
        <div className="flex flex-wrap -mx-2 min-h-full h-full">
          <div className="w-full md:w-1/5 mb-4 h-full">
            <SettingNavigation />
          </div>
          <div className="w-full md:w-4/5 h-full">
            <div className="bg-white dark:bg-gray-900 rounded-lg h-full">
              <div className="p-0">
                <BasicInformation />
                <hr className="border-gray-300 dark:border-gray-700" />
                <PersonalInformation />

                <div className="p-4 flex justify-center items-center gap-3">
                  <Button
                    type="button"
                    className="bg-blue-500 hover:bg-blue-600 text-white text-sm font-semibold"
                  >
                    Submit
                  </Button>
                  <a href="#" className="text-blue-500 no-underline text-sm dark:text-blue-400">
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
