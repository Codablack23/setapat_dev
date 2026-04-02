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
    <div className="flex flex-wrap w-full gap-2 my-2">
      {specifications.map((s) => (
        <button
          type="button"
          onClick={selectItem(s)}
          className={`px-5 py-1 ${
            props.value.includes(s) ? "bg-setapat-black text-white" : ""
          } hover:bg-setapat-black hover:text-white rounded-md border text-sm border-setapat-black transition-all`}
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
    <div className="flex flex-wrap w-full gap-[6px] my-2">
      {allDays.map((d) => (
        <button
          type="button"
          onClick={selectItem(d)}
          className={`px-3 py-1 ${
            props.value.includes(d)
              ? "bg-setapat-black text-white"
              : "bg-transparent text-setapat-black"
          } hover:bg-setapat-black hover:text-white rounded-[4px] border text-sm border-setapat-black transition-all`}
          key={d}
        >
          {d.slice(0, 3)}
        </button>
      ))}
    </div>
  );
}

const designTools = [
  "Adobe Photoshop",
  "Adobe Illustrator",
  "Figma",
  "Adobe InDesign",
  "Canva",
  "Corel Draw",
  "Adobe After Effects",
  "Others",
];

export function DesignToolPicker(props: PickerProps) {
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
      {designTools.map((s) => (
        <button
          type="button"
          onClick={selectItem(s)}
          className={`px-5 py-1 ${
            props.value.includes(s)
              ? "bg-setapat-black text-white"
              : "bg-transparent text-setapat-black"
          } hover:bg-setapat-black hover:text-white rounded-[4px] border border-setapat-black text-sm transition-all`}
          key={s}
        >
          {s}
        </button>
      ))}
    </div>
  );
}

import TimeIcon from "@/app/icons/time";

interface WorkingHourPickerProps {
  opensAt: string;
  closesAt: string;
  setOpensAt: (val: string) => void;
  setClosesAt: (val: string) => void;
}

export function WorkingHourPicker({
  opensAt,
  closesAt,
  setOpensAt,
  setClosesAt,
}: WorkingHourPickerProps) {
  const rawStartTime = opensAt;
  const rawStopTime = closesAt;

  return (
    <div className="flex items-center gap-2 flex-1 my-[10px]">
      <button
        type="button"
        onClick={() => {
          setOpensAt("00:00");
          setClosesAt("23:59");
        }}
        className={`border text-center flex items-center justify-center text-sm rounded-md w-[56px] h-[32px] font-normal transition-all ${
          rawStartTime === "00:00" && rawStopTime === "23:59"
            ? "bg-setapat-black text-white border-setapat-black"
            : "border-setapat-black text-setapat-black hover:bg-setapat-black hover:text-white"
        }`}
      >
        24hrs
      </button>
      <div className="flex border border-setapat-black rounded-md py-0.5 items-center px-2 gap-2 transition-all">
        <div
          className={`flex items-center gap-2 border border-setapat-black rounded-md px-2  transition-all relative ${
            rawStartTime === "00:00" && rawStopTime === "23:59"
              ? "bg-setapat-black text-white"
              : "bg-transparent text-setapat-black"
          }`}
          onClick={(e) => {
            const input = e.currentTarget.querySelector("input");
            if (input) input.showPicker();
          }}
        >
          <input
            type="time"
            value={rawStartTime}
            onChange={(e) => setOpensAt(e.target.value)}
            style={
              rawStartTime === "00:00" && rawStopTime === "23:59"
                ? { colorScheme: "dark" }
                : undefined
            }
            className="text-sm font-normal bg-transparent outline-none cursor-pointer [&::-webkit-calendar-picker-indicator]:opacity-0 [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:inset-0 [&::-webkit-calendar-picker-indicator]:w-full [&::-webkit-calendar-picker-indicator]:h-full [&::-webkit-calendar-picker-indicator]:cursor-pointer z-10"
          />
          <TimeIcon
            width="24"
            height="24"
            fillColor={
              rawStartTime === "00:00" && rawStopTime === "23:59"
                ? "#ffffff"
                : "#000000"
            }
          />
        </div>

        <span>—</span>

        <div
          className={`flex items-center gap-2 border border-setapat-black rounded-md px-2  transition-all relative ${
            rawStartTime === "00:00" && rawStopTime === "23:59"
              ? "bg-setapat-black text-white"
              : "bg-transparent text-setapat-black"
          }`}
          onClick={(e) => {
            const input = e.currentTarget.querySelector("input");
            if (input) input.showPicker();
          }}
        >
          <input
            type="time"
            value={rawStopTime}
            onChange={(e) => setClosesAt(e.target.value)}
            style={
              rawStartTime === "00:00" && rawStopTime === "23:59"
                ? { colorScheme: "dark" }
                : undefined
            }
            className="text-sm font-normal bg-transparent outline-none cursor-pointer [&::-webkit-calendar-picker-indicator]:opacity-0 [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:inset-0 [&::-webkit-calendar-picker-indicator]:w-full [&::-webkit-calendar-picker-indicator]:h-full [&::-webkit-calendar-picker-indicator]:cursor-pointer z-10"
          />
          <TimeIcon
            width="24"
            height="24"
            fillColor={
              rawStartTime === "00:00" && rawStopTime === "23:59"
                ? "#ffffff"
                : "#000000"
            }
          />
        </div>
      </div>
    </div>
  );
}
