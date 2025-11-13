import { Banner } from '@payloadcms/ui/elements/Banner';

const baseClass = 'before-dashboard';

const BeforeDashboard = () => {
	return (
		<div className={baseClass}>
			<Banner className={`${baseClass}__banner`} type='success'>
				<h4>Welcome to your dashboard!</h4>
			</Banner>
		</div>
	);
};

export default BeforeDashboard;
