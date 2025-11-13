import { Error } from '../Error';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Width } from '../Width';

import type { TextField } from '@payloadcms/plugin-form-builder/types';
import type { FieldErrorsImpl, FieldValues, UseFormRegister } from 'react-hook-form';

export const Text = ({
	name,
	defaultValue,
	errors,
	label,
	register,
	required,
	width,
}: TextField & {
	errors: Partial<FieldErrorsImpl>;
	register: UseFormRegister<FieldValues>;
}) => {
	return (
		<Width width={width}>
			<Label htmlFor={name}>
				{label}

				{required && (
					<span className='required'>
						* <span className='sr-only'>(required)</span>
					</span>
				)}
			</Label>
			<Input defaultValue={defaultValue} id={name} type='text' {...register(name, { required })} />
			{errors[name] && <Error name={name} />}
		</Width>
	);
};
