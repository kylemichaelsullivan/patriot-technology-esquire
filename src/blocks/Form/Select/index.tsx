import { Controller } from 'react-hook-form';
import { Error } from '../Error';
import { Label } from '@/components/ui/label';
import {
	Select as SelectComponent,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/components/ui/select';
import { Width } from '../Width';

import type { Control, FieldErrorsImpl } from 'react-hook-form';
import type { SelectField } from '@payloadcms/plugin-form-builder/types';

export const Select = ({
	name,
	control,
	errors,
	label,
	options,
	required,
	width,
	defaultValue,
}: SelectField & {
	control: Control;
	errors: Partial<FieldErrorsImpl>;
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
			<Controller
				control={control}
				defaultValue={defaultValue}
				name={name}
				render={({ field: { onChange, value } }) => {
					const controlledValue = options.find(t => t.value === value);

					return (
						<SelectComponent onValueChange={val => onChange(val)} value={controlledValue?.value}>
							<SelectTrigger className='w-full' id={name}>
								<SelectValue placeholder={label} />
							</SelectTrigger>
							<SelectContent>
								{options.map(({ label, value }) => {
									return (
										<SelectItem value={value} key={value}>
											{label}
										</SelectItem>
									);
								})}
							</SelectContent>
						</SelectComponent>
					);
				}}
				rules={{ required }}
			/>
			{errors[name] && <Error name={name} />}
		</Width>
	);
};
