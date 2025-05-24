import Header from '~/components/layout/Header'
import Sidebar from '~/components/navigation/Sidebar'
import PostCard from '~/components/post/PostCard'
import SuggestionsSection from '~/components/ui/SuggestionsSection'
import UserListItem from '~/components/ui/UserListItem'

const MainLayout = () => {
	const suggestedUsers = [
		{
			id: '1',
			avatar: 'https://i.pravatar.cc/150?img=1',
			username: 'johndoe',
			subtitle: 'Followed by user1 + 2 more'
		},
		{
			id: '2',
			avatar: 'https://i.pravatar.cc/150?img=2',
			username: 'janedoe',
			subtitle: 'Suggested for you'
		},
		{
			id: '3',
			avatar: 'https://i.pravatar.cc/150?img=3',
			username: 'mike_smith',
			subtitle: 'New to Instagram'
		}
	]

	const currentUser = {
		avatar: 'https://i.pravatar.cc/150?img=4',
		username: 'current_user',
		subtitle: 'Your Profile'
	}

	const handleUserFollow = (userId: string) => {
		console.log('Follow user:', userId)
	}

	const handleUserDismiss = (userId: string) => {
		console.log('Dismiss user:', userId)
	}

	const handleSeeAll = () => {
		console.log('See all suggestions')
	}

	return (
		<div className="min-h-screen bg-[#FAFAFA]">
			<Header />

			<div className="flex pt-[82px]">
				<div className="fixed left-0 top-[82px] h-[calc(100vh-82px)] bg-white">
					<Sidebar />
				</div>

				<main className="flex-1 ml-[220px] mr-[320px] flex">
					<div className="flex-1">
						<div className="max-w-[470px] mx-auto space-y-4 py-8">
							<PostCard
								user={{
									avatar: '/images/avatar.jpg',
									username: 'johndoe',
									isVerified: true
								}}
								timestamp="2h ago"
								image=""
								likes={42}
								caption="Hello world!"
								comments={[{ username: 'jane', content: 'Great post!' }]}
								totalComments={1}
							/>

							<div className="bg-white rounded-lg border border-[#efefef] p-4">
								<SuggestionsSection
									title="Suggestions for you"
									users={suggestedUsers}
									onSeeAll={handleSeeAll}
									onUserFollow={handleUserFollow}
									onUserDismiss={handleUserDismiss}
									className="w-full"
								/>
							</div>
						</div>
					</div>

					<div className="fixed right-0 top-[82px] w-[320px] h-[calc(100vh-82px)] bg-white border-l border-[#efefef] overflow-y-auto">
						<div className="p-4">
							<div className="mb-6">
								<UserListItem
									avatar={currentUser.avatar}
									username={currentUser.username}
									subtitle={currentUser.subtitle}
									isFollowing={true}
									onActionClick={() => {}}
								/>
							</div>

							<div className="flex justify-between items-center mb-4">
								<span className="text-sm font-semibold text-[#8e8e8e]">
									Suggested for you
								</span>
								<button
									type="button"
									className="text-xs font-semibold text-black"
								>
									See All
								</button>
							</div>

							<div className="space-y-3">
								{suggestedUsers.map((user) => (
									<UserListItem
										key={user.id}
										avatar={user.avatar}
										username={user.username}
										subtitle={user.subtitle}
										isFollowing={false}
										onActionClick={() => handleUserFollow(user.id)}
									/>
								))}
							</div>
						</div>
					</div>
				</main>
			</div>
		</div>
	)
}

export default MainLayout
