import React from 'react'

interface FormFieldProps {
  className: string
  text: string
  children: React.ReactNode
}

export const FormField = ({ className, text, children }: FormFieldProps) => {
  return (
    <div className="mb-4 flex">
      <div className="w-[194px] min-w-[194px] text-right pr-2">
        <label className={`font-semibold mb-0 block ${className}`}>
          {text}
        </label>
      </div>
      <div className="flex-1">{children}</div>
    </div>
  )
}
