import { InputField } from '~/components/molecules/InputField'
import { useState } from 'react'

export const GeneralSetting = () => {
	const [name, setName] = useState('')
	const [username, setUsername] = useState('')
	const [website, setWebsite] = useState('')
	const [bio, setBio] = useState('')
	const [error, setError] = useState<{
		name?: string
		username?: string
		website?: string
		bio?: string
	}>({})

	return (
		<>
			{/* Name */}
			<InputField
				labelText="Name"
				id="name"
				className={''}
				value={name}
				onChange={(e) => {
					setName(e.target.value)
					setError((prev) => ({ ...prev, name: '' }))
				}}
				description={[
					"Help people discover your account by using the name you're known by: either your full name, nickname, or business name.",
					'You can only change your name twice within 14 days'
				]}
				errorMessage={error.name}
			/>

			{/* Username */}
			<InputField
				labelText="Username"
				id="username"
				className={''}
				value={username}
				onChange={(e) => {
					setUsername(e.target.value)
					setError((prev) => ({ ...prev, username: '' }))
				}}
				description={`In most cases, you'll be able to change your username back to ${username} for another 14 days`}
				errorMessage={error.username}
				other={
					<a href="#" className="text-primary">
						Learn more
					</a>
				}
			/>

			{/* Website */}
			<InputField
				labelText="Website"
				id="website"
				className={'disabled'}
				value={website}
				placeholder="Website"
				onChange={(e) => {
					setWebsite(e.target.value)
					setError((prev) => ({ ...prev, website: '' }))
				}}
				description="Editing your links is only available on mobile. Visit the Instagram app and edit your profile to change the websites in your bio"
				errorMessage={error.website}
			/>

			{/* Bio */}
			<InputField
				labelText="Bio"
				id="bio"
				className={''}
				value={bio}
				onChange={(e) => {
					setBio(e.target.value)
					setError((prev) => ({ ...prev, bio: '' }))
				}}
				description={`${bio.length}/150`}
				errorMessage={error.bio}
				as={'textarea'}
			/>
		</>
	)
}
