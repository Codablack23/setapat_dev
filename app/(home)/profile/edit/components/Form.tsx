/** @format */

type SetState = (value: string) => void;

interface FormProps {
	firstName: string;
	lastName: string;
	email: string;
	telegramHandle: string;
	phoneNumber: string;
	setFirstName: SetState;
	setLastName: SetState;
	setEmail: SetState;
	setPhoneNumber: SetState;
	setTelegramHandle: SetState;
	isEditing: boolean;
}

export default function EditProfileForm(props: FormProps) {
	const {
		firstName,
		lastName,
		email,
		telegramHandle,
		phoneNumber,
		setEmail,
		setFirstName,
		setLastName,
		setPhoneNumber,
		setTelegramHandle,
		isEditing,
	} = props;
	return (
		<div className="my-8">
			<div className="bg-[#F0F0F0] lg:px-4 pl-[31px] lg:gap-2 mb-[1px] gap-[120px] lg:h-[79px] py-[11px] flex justify-between w-full lg:mb-0.5 rounded-md lg:py-2">
				<div className="">
					<input
						readOnly={!isEditing}
						disabled={!isEditing}
						className="block disabled:bg-transparent outline-none rounded-md lg:p-2 lg:text-xl text-[14px] lg:font-bold font-normal w-full"
						value={firstName}
						onChange={(e) => setFirstName(e.target.value)}
					/>
					<p className="lg:text-sm leading-[14px] text-gray-400 text-[10px] font-light lg:px-2">
						First Name
					</p>
				</div>

				<div className="">
					<input
						readOnly={!isEditing}
						disabled={!isEditing}
						className="block disabled:bg-transparent focus:bg-gray-50 outline-none bg-gray-50 w-full md:w-[215px] rounded-md lg:p-2 lg:text-xl text-[14px] lg:font-bold font-normal"
						value={lastName}
						onChange={(e) => setLastName(e.target.value)}
					/>
					<p className="lg:text-sm leading-[14px] text-gray-400 text-[10px] font-light lg:px-2">
						Last Name
					</p>
				</div>
			</div>

			<div className="bg-[#F0F0F0] pl-[31px] lg:px-4 lg:h-[79px] gap-2 flex w-full mb-0.5 rounded-md py-[11px] lg:py-2">
				<div className="lg:flex-1">
					<input
						readOnly={!isEditing}
						disabled={!isEditing}
						className="block disabled:bg-transparent focus:bg-gray-50 outline-none bg-gray-50 rounded-md lg:p-2  lg:text-xl text-[14px] lg:font-bold font-normal w-full"
						value={email}
						onChange={(e) => setEmail(e.target.value)}
					/>
					<p className="lg:text-sm lg:leading-[14px] text-gray-400 text-[10px] font-light lg:px-2">
						Email
					</p>
				</div>
			</div>

			<div className="bg-[#F0F0F0] px-[31px] lg:px-4 gap-2 flex w-full mb-0.5 rounded-md py-[11px] lg:py-2">
				<div className="flex-1">
					<input
						readOnly={!isEditing}
						disabled={!isEditing}
						className="block disabled:bg-transparent focus:bg-gray-50 outline-none rounded-md lg:p-2 lg:text-xl text-[14px] lg:font-bold font-normal"
						value={telegramHandle ? `@${telegramHandle}` : "N/A"}
						onChange={(e) => setTelegramHandle(`@${e.target.value}`)}
					/>
					<p className="lg:text-sm leading-[14px] text-gray-400 text-[10px] font-light lg:px-2">
						TelegramHandle
					</p>
				</div>
			</div>

			<div className="bg-[#F0F0F0] lg:px-4 px-[31px] gap-2 flex w-full mb-0.5 rounded-md py-[11px] lg:py-2">
				<div className="flex-1">
					<input
						readOnly={!isEditing}
						disabled={!isEditing}
						className="block  disabled:bg-transparent focus:bg-gray-50 outline-none bg-gray-50 rounded-md lg:p-2 lg:text-xl text-[14px] lg:font-bold font-normal w-full"
						value={phoneNumber}
						onChange={(e) => setPhoneNumber(e.target.value)}
					/>
					<p className="lg:text-sm leading-[14px] text-gray-400 text-[10px] font-light lg:px-2">
						Whatsapp/Call contact
					</p>
				</div>
			</div>
		</div>
	);
}
