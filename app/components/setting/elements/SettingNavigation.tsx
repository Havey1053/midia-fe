import { Anchor } from '~/components/setting/elements/Anchor'

export const SettingNavigation = () => {
  return (
    <div className="w-full mb-4">
      <div className="border rounded-lg bg-white dark:bg-gray-800 dark:border-gray-700">
        <div className="px-4 py-0">
          <a href="#" className="block py-2 text-sm font-medium hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400 transition-colors">
            Edit profile
          </a>
          <Anchor href="#" text="Professional account"/>
          <Anchor href="#" text="Change password"/>
          <Anchor href="#" text="Apps and websites"/>
          <Anchor href="#" text="Email notifications"/>
          <Anchor href="#" text="Push notifications"/>
          <Anchor href="#" text="Manage contacts"/>
          <Anchor href="#" text="Privacy and security"/>
          <Anchor href="#" text="Ads"/>
          <Anchor href="#" text="Supervision"/>
          <Anchor href="#" text="Emails from Instagram"/>
          <a
            href="#"
            className="block py-3 text-sm no-underline hover:underline text-blue-500 dark:text-blue-400"
          >
            Switch to personal account
          </a>
        </div>
      </div>
    </div>
  )
}
