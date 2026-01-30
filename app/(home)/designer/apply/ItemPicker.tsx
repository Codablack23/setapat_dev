/** @format */

"use client";
const specifications = [
  "Flyer",
  "Poster",
  "Invitation Card",
  "Certificate",
  "Business Card",
  "Letterhead",
  "Book Cover",
  "Cover Art",
  "Envelop",
  "Product Label",
  "Product Pack",
  "Flex Banner",
  "Web Banner",
  "Brochure",
  "Programme",
  "Newsletter",
  "Proposal",
  "Invoice",
];
const allDays = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];
interface PickerProps {
  value: string[];
  handleSelect: (values: string[]) => void;
}
export function SpecificationPicker(props: PickerProps) {
  const selectItem = (spec: string) => {
    return () => {
      if (props.value.includes(spec)) {
        return props.handleSelect(props.value.filter((item) => item !== spec));
      }

      return props.handleSelect([...props.value, spec]);
    };
  };
  return (
    <div className="flex px-3 flex-wrap w-full gap-2 my-2">
      {specifications.map((s) => (
        <button
          type="button"
          onClick={selectItem(s)}
          className={`px-5 py-1 ${
            props.value.includes(s) ? "bg-setapat-black text-white" : ""
          } hover:bg-setapat-black hover:text-white rounded-md border text-sm border-setapat-black`}
          key={s}
        >
          {s}
        </button>
      ))}
    </div>
  );
}
export function WorkingDayPicker(props: PickerProps) {
  const selectItem = (spec: string) => {
    return () => {
      if (props.value.includes(spec)) {
        return props.handleSelect(props.value.filter((item) => item !== spec));
      }
      return props.handleSelect([...props.value, spec]);
    };
  };
  return (
    <div className="flex flex-wrap w-full gap-2 my-2">
      {allDays.map((d) => (
        <button
          type="button"
          onClick={selectItem(d)}
          className={`px-5 py-1 ${
            props.value.includes(d) ? "bg-setapat-black text-white" : ""
          } hover:bg-setapat-black hover:text-white rounded-md border text-sm border-setapat-black`}
          key={d}
        >
          {d.slice(0, 3)}
        </button>
      ))}
    </div>
  );
}

export function WorkingHoursPicker() {
  return (
    <div className="flex items-center gap-x-[7px]">
      <button className="border text-sm rounded-md border-setapat-black px-3.5 py-1.5">
        24hrs
      </button>
      <div className="flex border gap-x-[7px] rounded-md border-setapat-black px-7 py-1">
        <button className="border text-sm rounded-md border-setapat-black px-3.5 py-1">
          9AM
        </button>
        <span>-</span>
        <button className="border text-sm rounded-md border-setapat-black px-3.5 py-1">
          5PM
        </button>
      </div>
    </div>
  );
}
