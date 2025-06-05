import { InputField } from '~/components/molecules/InputField'
import { useState } from 'react'

export const PersonalSetting = () => {
	const [email, setEmail] = useState('')
	const [phoneNumber, setPhoneNumber] = useState('')
	const [gender, setGender] = useState('')
	const [suggestion, setSuggestion] = useState('')

	const [error, setError] = useState<{
		email?: string
		phoneNumber?: string
		gender?: string
	}>({})

	return (
		<>
			<h4>Personal information</h4>
			<p>
				Provide your personal information, even if the account is used for a
				business, a pet or something else. This won't be a part of your public
				profile
			</p>

			{/* Email */}
			<InputField
				labelText="Email"
				id="email"
				className={''}
				placeholder="Email"
				value={email}
				onChange={(e) => {
					setEmail(e.target.value)
					setError((prev) => ({ ...prev, email: '' }))
				}}
				errorMessage={error.email}
			/>

			{/* Phone number */}
			<InputField
				labelText="Phone number"
				id="phone_number"
				className={''}
				placeholder="Phone number"
				value={phoneNumber}
				onChange={(e) => {
					setPhoneNumber(e.target.value)
					setError((prev) => ({ ...prev, phoneNumber: '' }))
				}}
				errorMessage={error.phoneNumber}
			/>

			{/* Gender */}
			<InputField
				labelText="Gender"
				id="gender"
				className={''}
				placeholder="Prefer not to say"
				value={gender}
				onChange={(e) => {
					setGender(e.target.value)
					setError((prev) => ({ ...prev, gender: '' }))
				}}
				errorMessage={error.gender}
			/>

			{/* Gender */}
			<InputField
				labelText="Show account suggestions on profiles"
				id="suggestions"
				className={''}
				value={suggestion}
				type="checkbox"
				onChange={(e) => {
					setSuggestion(e.target.value)
					setError((prev) => ({ ...prev, suggestion: '' }))
				}}
				description="Choose whether people can seesimilar account sugguestions
				on your profile, and whether your account can be suggested on other profiles."
				other={
					<a href="#" className="text-primary">
						[?]
					</a>
				}
			/>
		</>
	)
}
