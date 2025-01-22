
type SetState = (value: string) => void;

interface FormProps{
    firstName: string,
    lastName: string,
    email: string,
    telegramHandle: string,
    phoneNumber: string,
    setFirstName: SetState,
    setLastName: SetState,
    setEmail: SetState,
    setPhoneNumber: SetState,
    setTelegramHandle: SetState,
    isEditing: boolean
}

export default function EditAccountForm(props:FormProps) {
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
        isEditing
    } = props;
  return (
        <div className="my-8 text-base md:text-lg">
            <div className="bg-grey-100 px-4 gap-2 flex w-full mb-0.5 rounded-md py-2">
                <div className="flex-1">
                    <input
                        readOnly={!isEditing}
                        disabled={!isEditing}
                        className="block disabled:bg-transparent focus:bg-gray-50 outline-none bg-gray-50 rounded-md p-2 text-xl font-bold w-full"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                    />
                    <p className="text-sm px-2">First Name</p>
                </div>
                <div className="flex-1">
                    <input
                        readOnly={!isEditing}
                        disabled={!isEditing}
                        className="block disabled:bg-transparent focus:bg-gray-50 outline-none bg-gray-50 w-full md:w-[215px] rounded-md p-2 text-xl font-bold"
                        value={lastName}
                        onChange={(e)=>setLastName(e.target.value)}
                    />
                    <p className="text-sm px-2">Last Name</p>
                </div>
            </div>
            <div className="bg-grey-100 px-4 gap-2 flex w-full mb-0.5 rounded-md py-2">
                <div className="flex-1">
                    <input
                        readOnly={!isEditing}
                        disabled={!isEditing}
                        className="block disabled:bg-transparent focus:bg-gray-50 outline-none bg-gray-50 rounded-md p-2  text-xl font-bold w-full"
                        value={email}
                        onChange={(e)=>setEmail(e.target.value)}
                    />
                    <p className="text-sm px-2">Email</p>
                </div>
            </div>
            <div className="bg-grey-100 px-4 gap-2 flex w-full mb-0.5 rounded-md py-2">
                <div className="flex-1">
                    <input
                        readOnly={!isEditing}
                        disabled={!isEditing}
                        className="block disabled:bg-transparent focus:bg-gray-50 outline-none bg-gray-50 rounded-md p-2 text-xl font-bold"
                        value={telegramHandle?`@${telegramHandle}`:"N/A"}
                        onChange={(e)=>setTelegramHandle(`@${e.target.value}`)}
                    />
                    <p className="text-sm px-2">TelegramHandle</p>
                </div>
            </div>
            <div className="bg-grey-100 px-4 gap-2 flex w-full mb-0.5 rounded-md py-2">
                <div className="flex-1">
                    <input
                        readOnly={!isEditing}
                        disabled={!isEditing}
                        className="block  disabled:bg-transparent focus:bg-gray-50 outline-none bg-gray-50 rounded-md p-2 text-xl font-bold w-full"
                        value={phoneNumber}
                        onChange={(e)=>setPhoneNumber(e.target.value)}
                    />
                    <p className="text-sm px-2">Whatsapp/Call contact</p>
                </div>
            </div>
        </div>
    );
}
