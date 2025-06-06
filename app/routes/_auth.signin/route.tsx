import { Link } from 'react-router'
import SignInForm from './SignInForm'
import { Card, CardBody, CardFooter, CardHeader } from '@heroui/react'

const SignInPage = () => {
  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <Card className="w-full max-w-lg p-6 shadow-xl">
        <CardHeader className="justify-center">
          <h5 className="text-2xl font-bold mb-4">Sign Into Your Account</h5>
        </CardHeader>
        <CardBody className="p-0">
          <SignInForm />
        </CardBody>
        <CardFooter className="justify-center">
          <p className="text-center mt-4">
            Don't have an account?{' '}
            <Link className="underline text-primary" to="/signup">
              Sign Up now
            </Link>{' '}
          </p>
        </CardFooter>
      </Card>
    </div>
  )
}

export default SignInPage
