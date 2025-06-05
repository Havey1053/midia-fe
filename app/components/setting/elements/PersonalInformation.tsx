import { useState } from 'react'
import { Checkbox, Input, Select, SelectItem } from '@heroui/react'

export const PersonalInformation = () => {
	const [email, setEmail] = useState('')
	const [phoneNumber, setPhoneNumber] = useState('')
	const [gender, setGender] = useState('')
	const [suggestion, setSuggestion] = useState(false)

	const [error, setError] = useState<{
		email?: string
		phoneNumber?: string
		gender?: string
	}>({})
	console.log(suggestion)

	return (
		<>
			<div className="px-4 pt-4 pb-2">
				<div className="flex">
					<div className="w-[194px] min-w-[194px] text-right pr-2"></div>
					<div className="flex-1">
						<h6 className="text-instagram-gray font-semibold mb-2 text-base">
							Personal information
						</h6>
						<p className="text-instagram-gray mb-4 text-12px leading-1-33 ml-[65px]">
							Provide your personal information, even if the account is used for
							a business, a pet or something else. This won't be part of your
							public profile.
						</p>
					</div>
				</div>

				{/* Email */}
				<div className="mb-4">
					<Input
						type="email"
						className="py-1 text-base focus:border-instagram-blue focus:ring focus:ring-instagram-blue focus:ring-opacity-25" // py-1, email, form-control:focus
						placeholder="Email"
						label="Email"
						labelPlacement="outside-left"
						value={email}
						onChange={(e) => {
							setEmail(e.target.value)
							setError((prev) => ({
								...prev,
								email: ''
							}))
						}}
					/>
					<p className="text-red-500">{error.email}</p> {/* text-danger */}
				</div>

				{/* Phone Number */}
				<div className="mb-4">
					<Input
						type="tel"
						className="py-1 text-base focus:border-instagram-blue focus:ring focus:ring-instagram-blue focus:ring-opacity-25" // py-1, phone, form-control:focus
						placeholder="Phone number"
						label="Phone number"
						labelPlacement="outside-left"
						value={phoneNumber}
						onChange={(e) => {
							setPhoneNumber(e.target.value)
							setError((prev) => ({
								...prev,
								phoneNumber: ''
							}))
						}}
					/>
					<p className="text-red-500">{error.phoneNumber}</p>{' '}
				</div>

				{/* Gender */}
				<div className="mb-4">
					<Select
						label="Gender"
						labelPlacement="outside-left"
						className="py-1 text-base focus:border-instagram-blue focus:ring focus:ring-instagram-blue focus:ring-opacity-25" // py-1, gender, form-control:focus
						placeholder="Select gender"
						selectedKeys={new Set(gender ? [gender] : [])}
						onChange={(e) => {
							setGender(e.target.value)
							setError((prev) => ({ ...prev, gender: '' }))
						}}
					>
						<SelectItem key="">Prefer not to say</SelectItem>
						<SelectItem key="male">Male</SelectItem>
						<SelectItem key="female">Female</SelectItem>
						<SelectItem key="custom">Custom</SelectItem>
					</Select>
					<p className="text-red-500">{error.gender}</p>
				</div>

				{/* Suggestion */}
				<div className="flex mb-4">
					<div className="w-[194px] min-w-[194px] text-right pr-2">
						<label className="font-bold mb-0">
							Show account suggestions on profiles
						</label>
					</div>
					<div className="flex-1">
						<Checkbox
							isSelected={suggestion}
							onValueChange={setSuggestion}
						>
							<span className="text-sm leading-1-43 ">
								Choose whether people can see similar account suggestions on
								your profile, and whether your account can be suggested on other
								profiles.
							</span>
						</Checkbox>
					</div>
				</div>
			</div>
		</>
	)
}
