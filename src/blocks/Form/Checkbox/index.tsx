import { Checkbox as CheckboxUi } from '@/components/ui/checkbox';
import { Error } from '../Error';
import { Label } from '@/components/ui/label';
import { useFormContext } from 'react-hook-form';
import { Width } from '../Width';

import type { CheckboxField } from '@payloadcms/plugin-form-builder/types';
import type { FieldErrorsImpl, FieldValues, UseFormRegister } from 'react-hook-form';

export const Checkbox = ({
	name,
	defaultValue,
	errors,
	label,
	register,
	required,
	width,
}: CheckboxField & {
	errors: Partial<FieldErrorsImpl>;
	register: UseFormRegister<FieldValues>;
}) => {
	const props = register(name, { required: required });
	const { setValue } = useFormContext();

	return (
		<Width width={width}>
			<div className='flex items-center gap-2'>
				<CheckboxUi
					defaultChecked={defaultValue}
					id={name}
					{...props}
					onCheckedChange={checked => {
						setValue(props.name, checked);
					}}
				/>
				<Label htmlFor={name}>
					{required && (
						<span className='required'>
							* <span className='sr-only'>(required)</span>
						</span>
					)}
					{label}
				</Label>
			</div>
			{errors[name] && <Error name={name} />}
		</Width>
	);
};
