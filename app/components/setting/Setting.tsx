import { BasicInformation } from '~/components/setting/elements/BasicInformation'
import { PersonalInformation } from '~/components/setting/elements/PersonalInformation'
import { Button } from '@heroui/react'

export const Setting = () => {
	return (
		<>
			<div className="">
				<div className="bg-white rounded-lg">
					<div className="p-0">
						<BasicInformation />
						<PersonalInformation />

						<div className="p-4 flex justify-center items-center">
							<Button
								type="button"
								color="primary"
							>Submit</Button>
							<a
								href="#"
								className="text-instagram-blue no-underline text-14px p-3"
							>Temporarily deactivate my account</a>
						</div>
					</div>
				</div>
			</div>
		</>
	)
}
