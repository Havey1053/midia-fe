import { Button, Form, Input } from '@heroui/react'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import z from 'zod'

const schema = z.object({
  email: z
    .string()
    .email({ message: 'Invalid email address' })
    .min(1, { message: 'Email is required' }),
  password: z
    .string()
    .min(8, { message: 'Password must be at least 8 characters long' })
})

const SignInForm = () => {
  const { control, handleSubmit } = useForm({
    defaultValues: {
      email: '',
      password: ''
    },
    resolver: zodResolver(schema)
  })

  const onSubmit = async (data: z.infer<typeof schema>) => {
    console.log('Form submitted:', data)
  }

  return (
    <Form className="w-full max-w-md gap-4" onSubmit={handleSubmit(onSubmit)}>
      <Controller
        control={control}
        name="email"
        render={({
          field: { name, value, onChange, onBlur, ref },
          fieldState: { invalid, error }
        }) => (
          <Input
            ref={ref}
            name={name}
            value={value}
            isInvalid={invalid}
            onChange={onChange}
            onBlur={onBlur}
            errorMessage={error?.message}
            validationBehavior="aria"
            isRequired
            label="Email"
            type="email"
          />
        )}
      />

      <Controller
        control={control}
        name="password"
        render={({
          field: { name, value, onChange, onBlur, ref },
          fieldState: { invalid, error }
        }) => (
          <Input
            ref={ref}
            name={name}
            value={value}
            isInvalid={invalid}
            onChange={onChange}
            onBlur={onBlur}
            errorMessage={error?.message}
            isRequired
            label="Password"
            type="password"
            validationBehavior="aria"
            autoComplete="current-password"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck="false"
          />
        )}
      />

      <Button color="primary" type="submit" fullWidth>
        Sign In
      </Button>
    </Form>
  )
}

export default SignInForm
