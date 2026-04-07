import CheckedIconFilled from "@/app/icons/checked";
import UnCheckedIcon from "@/app/icons/unchecked";

interface SetapatCheckBoxProps {
  checked: boolean;
  onClick: () => void;
  disabled?: boolean;
  fillColor?: string;
  checkColor?: string;
}

export default function SetapatCheckBox(props: SetapatCheckBoxProps) {
  const { checked, onClick } = props;
  return (
    <>
      <button
        aria-disabled={props.disabled}
        type="button"
        onClick={onClick}
        className={`h-[24px] w-[24px] flex items-center justify-center cursor-pointer lg:hidden`}
      >
        {checked ? (
          <CheckedIconFilled
            fillColor={props.fillColor}
            height={"16px"}
            width={"16px"}
          />
        ) : (
          <UnCheckedIcon
            fillColor={props.checkColor}
            height={"16px"}
            width={"16px"}
          />
        )}
      </button>
      <button
        aria-disabled={props.disabled}
        type="button"
        onClick={onClick}
        className={`h-[24px] w-[24px] hidden lg:flex items-center justify-center cursor-pointer`}
      >
        {checked ? (
          <CheckedIconFilled
            height={"24px"}
            width={"24px"}
            fillColor={props.fillColor}
          />
        ) : (
          <UnCheckedIcon
            height={"24px"}
            width={"24px"}
            fillColor={props.checkColor}
          />
        )}
      </button>
    </>
  );
}
