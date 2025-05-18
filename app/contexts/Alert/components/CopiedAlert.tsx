/** @format */

export function CustomCopiedAlert() {
	return (
		<div className="fixed bottom-5 w-full z-[1000000]  flex justify-center mx-auto items-center gap-2">
			<div>
				<button className="card-inner-2 bg-white shadow-lg inline-flex lg:min-w-[426px] min-w-[175px] items-center rounded-lg px-4 h-8 lg:h-11">
					<span className="text-sm lg:text-base font-normal">
						Order number copied!
					</span>
				</button>
			</div>
		</div>
	);
}
