import { GeneralSetting } from '~/components/organisms/user-setting/GeneralSetting'
import { PersonalSetting } from '~/components/organisms/user-setting/PersonalSetting'
import { Button } from '@heroui/react'

export const Setting = () => {
	return (
		<>
			<form>
				<GeneralSetting />
				<PersonalSetting />
				<Button type="button">Submit</Button>
				<a href="#" className="text-primary">
					Temporarily deactivate my account
				</a>
			</form>
		</>
	)
}
