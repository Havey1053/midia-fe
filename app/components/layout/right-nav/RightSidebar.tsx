import SuggestedUsersList from '~/components/suggestion/SuggestedUsersList'

const RightSidebar = () => {
  return (
    <aside className="sticky right-0 top-0 h-screen w-72 bg-white dark:bg-neutral-800 border-l border-neutral-300 dark:border-neutral-600 shadow-lg ease-in-out transform md:translate-x-0 translate-x-full hidden md:flex flex-col gap-4">
      <SuggestedUsersList />
    </aside>
  )
}

export default RightSidebar
