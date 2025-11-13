import { cn } from '@/utilities/ui';

const Card = ({
	className,
	ref,
	...props
}: {
	ref?: React.Ref<HTMLDivElement>;
} & React.HTMLAttributes<HTMLDivElement>) => (
	<div
		className={cn('rounded-lg border bg-card text-card-foreground shadow-sm', className)}
		ref={ref}
		{...props}
	/>
);

const CardHeader = ({
	className,
	ref,
	...props
}: {
	ref?: React.Ref<HTMLDivElement>;
} & React.HTMLAttributes<HTMLDivElement>) => (
	<div className={cn('flex flex-col space-y-1.5 p-6', className)} ref={ref} {...props} />
);

const CardTitle = ({
	className,
	ref,
	...props
}: {
	ref?: React.Ref<HTMLHeadingElement>;
} & React.HTMLAttributes<HTMLHeadingElement>) => (
	<h3
		className={cn('text-2xl font-semibold leading-none tracking-tight', className)}
		ref={ref}
		{...props}
	/>
);

const CardDescription = ({
	className,
	ref,
	...props
}: {
	ref?: React.Ref<HTMLParagraphElement>;
} & React.HTMLAttributes<HTMLParagraphElement>) => (
	<p className={cn('text-sm text-muted-foreground', className)} ref={ref} {...props} />
);

const CardContent = ({
	className,
	ref,
	...props
}: {
	ref?: React.Ref<HTMLDivElement>;
} & React.HTMLAttributes<HTMLDivElement>) => (
	<div className={cn('p-6 pt-0', className)} ref={ref} {...props} />
);

const CardFooter = ({
	className,
	ref,
	...props
}: {
	ref?: React.Ref<HTMLDivElement>;
} & React.HTMLAttributes<HTMLDivElement>) => (
	<div className={cn('flex items-center p-6 pt-0', className)} ref={ref} {...props} />
);

export { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle };
