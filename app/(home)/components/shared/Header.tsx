/** @format */

interface Props {
	title: string;
}

export default function Header(props: Props) {
	const { title } = props;
	return (
		<header className="flex items-center h-[56px] sm:h-[51px]">
			<p className="uppercase ml-auto md:ml-24 text-sm md:text-base  font-light sm:font-medium text-gray-700">
				{title}
			</p>
		</header>
	);
}
