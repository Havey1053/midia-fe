import React, { useState } from 'react'
import { Input } from '@heroui/react'
import { Textarea } from '@heroui/react'

export const BasicInformation = () => {
	const [name, setName] = useState('')
	const [username, setUsername] = useState('Hehehe')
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
			<div className="px-4 pt-4 pb-2">
				{/* Profile Header */}
				<div className="flex mb-4">
					<div className="w-[194px] min-w-[194px] text-right pr-2">
						<div
							className="
                bg-gradient-to-br from-[#f09433] via-[#e6683c] to-[#bc1888]
                w-[50px] h-[50px] text-14px ml-[130px] mt-[10px]
                rounded-full flex items-center justify-center text-white font-bold
              "
						>
							{username.at(0)?.toUpperCase()}
						</div>
					</div>
					<div className="flex-1">
						<h5 className="mb-1 font-normal">{username}</h5>{' '}
						<a
							href="#"
							className="text-instagram-blue no-underline text-14px font-bold" // text-instagram, text-decoration-none, profile-photo, fw-bold
						>
							Change profile photo
						</a>
					</div>
				</div>

				{/* Name */}
				<div className="mb-4">
					<Input
						className="py-1 text-base"
						value={name}
						placeholder="Name"
						label="Name"
						labelPlacement="outside-left"
						onChange={(e) => {
							setName(e.target.value)
							setError((prev) => ({
								...prev,
								name: ''
							}))
						}}
					/>
					<div className="text-instagram-gray mt-2 text-[15px] leading-1-33 ml-[65px]">
						{' '}
						{/* form-text, text-muted-instagram, mt-2, describe */}
						Help people discover your account by using the name you're known by:
						either your full name, nickname, or business name.
						<br />
						You can only change your name twice within 14 days.
					</div>
					<p className="text-red-500">{error.name}</p> {/* text-danger */}
				</div>

				{/* Username */}
				<div className="mb-4">
					<Input
						className="py-1 text-base focus:border-instagram-blue focus:ring focus:ring-instagram-blue focus:ring-opacity-25" // py-1, username, form-control:focus
						value={username}
						placeholder="Username"
						label="User name"
						labelPlacement="outside-left"
						onChange={(e) => {
							setUsername(e.target.value)
							setError((prev) => ({
								...prev,
								username: ''
							}))
						}}
					/>
					<div className="text-instagram-gray mt-2 text-[15px] leading-1-33 ml-[65px]">
						In most cases, you'll be able to change your username back to
						{username} for another 14 days.
						<a href="#" className="text-instagram-blue no-underline">
							Learn more
						</a>
					</div>
					<p className="text-red-500">{error.username}</p>
				</div>

				{/* Website */}
				<div className="mb-4">
					<Input
						className="py-1 text-base focus:border-instagram-blue focus:ring focus:ring-instagram-blue focus:ring-opacity-25" // py-1, website, form-control:focus
						value={website}
						placeholder="Website"
						label="Website"
						labelPlacement="outside-left"
						onChange={(e) => {
							setWebsite(e.target.value)
							setError((prev) => ({
								...prev,
								website: ''
							}))
						}}
						disabled
					/>
					<div className="text-instagram-gray mt-2 text-[15px] leading-1-33 ml-[65px]">
						Editing your links is only available on mobile. Visit the Instagram
						app and edit your profile to change the websites in your bio.
					</div>
					<p className="text-red-500">{error.website}</p>
				</div>

				{/* Bio */}
				<div className="mb-4">
					<Textarea
						className="py-1 text-base resize-y focus:border-instagram-blue focus:ring focus:ring-instagram-blue focus:ring-opacity-25" // py-1, bio, form-control:focus, resize-vertical
						rows={3}
						placeholder="Bio"
						id="bioTextarea"
						value={bio}
						label="Bio"
						labelPlacement="outside-left"
						onChange={(e) => {
							setBio(e.target.value)
							setError((prev) => ({
								...prev,
								bio: ''
							}))
						}}
					/>
					<div className="flex mt-1">
						<small
							className="text-instagram-gray text-[15px] leading-1-33 ml-[65px]"
							id="charCount"
						>
							{bio.length} / 150
						</small>
					</div>
					<p className="text-red-500">{error.bio}</p>
				</div>
			</div>
		</>
	)
}
