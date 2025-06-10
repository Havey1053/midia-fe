import { Link } from '@heroui/react'
import SignUpForm from './SignUpForm'
import BrandLogo from '~/components/ui/BrandLogo'
import ThemeSwitcher from '~/components/layout/header/ThemeSwitcher'
import type { MetaFunction } from 'react-router'

export const meta: MetaFunction = () => {
  return [{ title: 'Midia | Sign Up' }]
}

const SignUpPage = () => {
  return (
    <div className="container mx-auto px-2 h-screen w-screen">
      <div className="flex w-full h-full">
        <div className="hidden lg:block relative basis-2/3">
          img
          {/* <img
            src="https://unsplash.com/photos/a-red-box-with-a-white-heart-on-it-u_deiQuHreE"
            alt="illustration"
            className=""
          /> */}
        </div>
        <main className="relative flex-1 h-full flex flex-col justify-center items-center">
          <ThemeSwitcher className="absolute top-4 right-2" />
          <BrandLogo />
          <h1 className="text-2xl font-bold my-4 text-center text-neutral-600 dark:text-neutral-300">
            Sign up now
          </h1>
          <SignUpForm />
          <p className="text-center mt-4">
            Have an account?
            <Link className="hover:underline text-primary ml-1" href="/signin">
              Sign in
            </Link>
          </p>
        </main>
      </div>
    </div>
  )
}

export default SignUpPage
