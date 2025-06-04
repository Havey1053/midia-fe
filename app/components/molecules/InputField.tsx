import { Input, type InputProps } from '@heroui/react'
import React from 'react'

interface InputFieldProps extends InputProps {
	text: string
}

export const InputField = ({
	text,
	id,
	className,
	placeholder,
	value,
	onChange,
	...rest
}: InputFieldProps) => {
	return (
		<>
			<label htmlFor={id}>{text}</label>
			<Input
				id={id}
				className={className}
				placeholder={placeholder}
				value={value}
				onChange={onChange}
				{...rest}
			/>
		</>
	)
}
