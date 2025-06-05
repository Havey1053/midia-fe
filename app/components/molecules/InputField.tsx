import { Input, type InputProps } from '@heroui/react'
import React from 'react'

interface InputFieldProps extends InputProps {
	labelText: string
	description?: string | string[] | React.ReactNode
	errorMessage?: string
	other?: string | React.ReactNode
}

export const InputField = ({
	labelText,
	id,
	className,
	placeholder,
	value,
	onChange,
	type = 'text',
	description,
	errorMessage,
	other,
	...rest
}: InputFieldProps) => {
	return (
		<div className="d-flex">
			<label htmlFor={id} className="fw-semibold">
				{labelText}
			</label>
			<Input
				id={id}
				className={className}
				placeholder={placeholder}
				type={type}
				value={value}
				onChange={onChange}
				aria-describedby={description ? `${id}-desc` : undefined}
				{...rest}
			/>
			{description && (
				<div id={`${id}-desc`}>
					{Array.isArray(description) ? (
						description.map((line) => <p key={line}>{line}</p>)
					) : (
						<p>{description}</p>
					)}
				</div>
			)}
			{errorMessage && (
				<p className="text-danger" role={'alert'}>
					{errorMessage}
				</p>
			)}
			{other}
		</div>
	)
}
