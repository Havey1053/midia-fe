import { InputField } from '~/components/molecules/InputField'
import { useState } from 'react'

export const EditProfile = () => {
	const [name, setName] = useState('')
	return (
		<>
			<InputField
				text="Name"
				id="name"
				className={''}
				value={name}
				onChange={(e) => setName(e.target.value)}
			/>
		</>
	)
}
