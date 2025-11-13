import { Controller } from 'react-hook-form';
import { countryOptions } from './options';
import { Error } from '../Error';
import { Label } from '@/components/ui/label';
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/components/ui/select';
import { Width } from '../Width';

import type { Control, FieldErrorsImpl } from 'react-hook-form';
import type { CountryField } from '@payloadcms/plugin-form-builder/types';

export const Country = ({
	name,
	control,
	errors,
	label,
	required,
	width,
}: CountryField & {
	control: Control;
	errors: Partial<FieldErrorsImpl>;
}) => {
	return (
		<Width width={width}>
			<Label className='' htmlFor={name}>
				{label}

				{required && (
					<span className='required'>
						* <span className='sr-only'>(required)</span>
					</span>
				)}
			</Label>
			<Controller
				control={control}
				defaultValue=''
				name={name}
				render={({ field: { onChange, value } }) => {
					const controlledValue = countryOptions.find(t => t.value === value);

					return (
						<Select onValueChange={val => onChange(val)} value={controlledValue?.value}>
							<SelectTrigger className='w-full' id={name}>
								<SelectValue placeholder={label} />
							</SelectTrigger>
							<SelectContent>
								{countryOptions.map(({ label, value }) => {
									return (
										<SelectItem key={value} value={value}>
											{label}
										</SelectItem>
									);
								})}
							</SelectContent>
						</Select>
					);
				}}
				rules={{ required }}
			/>
			{errors[name] && <Error name={name} />}
		</Width>
	);
};
