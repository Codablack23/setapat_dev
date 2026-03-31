"use client";

import { SetapatDropDown } from "@/app/(home)/components/shared/SetapatDropDown";

import Link from "next/link";
import { InputHTMLAttributes, FormEvent, useState } from "react";
import useModal from "@/hooks/useModal";
import PlansAndPricingPage from "@/app/(home)/plans-pricing/components/PlansAndPricingPage";
import {
  SpecificationPicker,
  WorkingDayPicker,
  DesignToolPicker,
  WorkingHourPicker,
} from "./ItemPicker";
import { message, Spin } from "antd";
import { DesignerApplicationService } from "@/services/Application";
import { useRouter } from "next/navigation";

interface InputFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  overrideClass?: boolean;
}

function InputField({
  label,
  overrideClass = false,
  className,
  required,
  ...props
}: InputFieldProps) {
  return (
    <div className="flex-1">
      <label
        htmlFor={props.id}
        className="font-normal px-3 text-[#A8A8A8] text-sm md:text-base"
      >
        {label} {required && <span>*</span>}
      </label>
      <input
        required={required}
        className={
          overrideClass
            ? className
            : `${className} w-full px-3 h-[48px] placeholder:text-[#A8A8A8] text-base md:text-lg font-light rounded-md border border-[#707070]`
        }
        {...props}
      />
    </div>
  );
}

export default function ApplicationForm() {
  const [workingDays, setWorkingDays] = useState<string[]>([]);
  const [tools, setTools] = useState<string[]>([]);
  const [designerSpecifications, setDesignerSpecifications] = useState<
    string[]
  >([]);
  const [opensAt, setOpensAt] = useState<string>("09:00");
  const [closesAt, setClosesAt] = useState<string>("18:00");
  const [rank, setRank] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [pricingShown, openPricing, closePricing] = useModal(false);
  
  const router = useRouter();

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    const payload = {
      firstname: formData.get("firstname") as string,
      lastname: formData.get("lastname") as string,
      email: formData.get("email") as string,
      phone_number:
        `${formData.get("country_code") || "+234"}${formData.get("phone_number") || ""}`.trim(),
      telegram_handle: formData.get("telegram_handle") as string,
      designer_specifications: designerSpecifications,
      working_days: workingDays,
      opens_at: opensAt,
      closes_at: closesAt,
      tools,
      resume_link: formData.get("resume_link") as string,
      portfolio_link: formData.get("portfolio_link") as string,
      rank,
    };

    setLoading(true);
    try {
      const res = await DesignerApplicationService.apply(payload);
      if (res.status != "success") {
        throw new Error(res.message);
      }
      message.success("Application submitted successfully!");
      router.push("/designer/submitted");
    } catch (error: any) {
      const errorMessage =
        (error as Error)?.message ||
        "Failed to submit application. Please try again.";
      message.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {pricingShown && (
        <div className="fixed top-0 left-0 w-full h-full overflow-auto bg-white z-[10000000]">
          <PlansAndPricingPage onClose={closePricing} />
        </div>
      )}
      <div className="px-4">
        <div className="w-full max-w-[650px] border border-black rounded-lg py-5 mx-auto px-[15px] sm:px-[55px]">
          <form className=" max-w-[539px] mx-auto" onSubmit={handleSubmit}>
            <p className="font-bold text-[32px] md:text-[40px] text-[#707070] leading-8 md:leading-10 md:mb-[30px] text-center">
              Designer <br /> Application
            </p>

            <div className="text-center pt-[18px] md:py-3 px-2 max-w-[400px] mx-auto rounded-none mb-[30px]">
              <p className="text-[#707070] font-normal text-sm md:text-base leading-4">
                Design With Purpose.
              </p>
              <p className="text-[#707070] font-normal text-sm md:text-base">
                Earn With Structure.
              </p>
              <p className="mt-2 text-[#707070] text-sm md:text-base">
                Work-for-hire | 50:50 earning model
              </p>
              <p className="text-[#707070] text-sm md:text-base">
                See our{" "}
                <button
                  type="button"
                  onClick={openPricing}
                  className="font-bold underline text-black cursor-pointer"
                >
                  Plans & Pricing
                </button>
              </p>
            </div>

            <div className="mt-4">
              <div className="my-2 gap-2 space-y-[6px]">
                <InputField
                  name="firstname"
                  placeholder="First Name"
                  label="First Name"
                  required
                />
                <InputField
                  name="lastname"
                  required
                  placeholder="Last Name"
                  label="Last Name"
                />
                <InputField
                  name="email"
                  type="email"
                  required
                  placeholder="Enter Email"
                  label="Email Address"
                />

                <div className="flex-1 w-full my-2">
                  <label className="font-normal px-3 text-[#A8A8A8] text-sm md:text-base mb-1 block">
                    Phone Number <span>*</span>
                  </label>
                  <div className="flex gap-2 w-full">
                    <select
                      name="country_code"
                      className="h-[48px] bg-transparent text-base md:text-lg font-light rounded-md border border-[#707070] px-3 focus:outline-none focus:ring-1 focus:ring-black"
                      defaultValue="+234"
                    >
                      <option value="+234">+234</option>
                      <option value="+1">+1</option>
                      <option value="+44">+44</option>
                      <option value="+233">+233</option>
                    </select>
                    <input
                      name="phone_number"
                      type="text"
                      required
                      placeholder="123 456 7890"
                      className="flex-1 h-[48px] placeholder:text-[#A8A8A8] text-base md:text-lg font-light rounded-md border border-[#707070] px-3 focus:outline-none focus:ring-1 focus:ring-black"
                    />
                  </div>
                </div>

                <InputField
                  name="telegram_handle"
                  required
                  placeholder="Enter your Telegram handle"
                  label="Telegram Handle"
                />

                <div className="my-2 w-full">
                  <label
                    htmlFor=""
                    className="font-normal px-3 text-[#A8A8A8] text-sm md:text-base"
                  >
                    Design Specifications <span>*</span>
                  </label>
                  <div className="md:w-full pl-[16px] md:pl-0">
                    <SpecificationPicker
                      value={designerSpecifications}
                      handleSelect={setDesignerSpecifications}
                    />
                  </div>
                </div>
                <div className="my-2 w-full">
                  <label
                    htmlFor=""
                    className="font-normal px-3 text-[#A8A8A8] text-sm md:text-base"
                  >
                    Working Days <span>*</span>
                  </label>
                  <div className="md:w-full pl-[16px] md:pl-0">
                    <WorkingDayPicker
                      value={workingDays}
                      handleSelect={setWorkingDays}
                    />
                  </div>
                </div>
                <div className="my-2 w-full">
                  <label
                    htmlFor=""
                    className="font-normal px-3 text-[#A8A8A8] text-sm md:text-base"
                  >
                    Working Hours <span>*</span>
                  </label>
                  <div className="md:w-full pl-[16px] md:pl-0">
                    <WorkingHourPicker
                      opensAt={opensAt}
                      setOpensAt={setOpensAt}
                      closesAt={closesAt}
                      setClosesAt={setClosesAt}
                    />
                  </div>
                </div>
                <div className="my-2 w-full">
                  <label
                    htmlFor=""
                    className="font-normal px-3 text-[#A8A8A8] text-sm md:text-base"
                  >
                    Design Tools <span>*</span>
                  </label>
                  <div className="md:w-full pl-[16px] md:pl-0">
                    <DesignToolPicker value={tools} handleSelect={setTools} />
                  </div>
                </div>

                <InputField
                  name="resume_link"
                  required
                  placeholder="Enter your Resume link"
                  label="Resume Link"
                />
                <InputField
                  name="portfolio_link"
                  required
                  placeholder="Enter your Portfolio link"
                  label="Portfolio Link"
                />
                <div className="my-2 w-full">
                  <label className="font-normal px-3 text-[#A8A8A8] text-sm md:text-base">
                    Designer Rank <span>*</span>
                  </label>
                  <SetapatDropDown
                    value={rank}
                    label={
                      rank ? (
                        <p className="text-black text-sm md:text-lg">
                          {rank === "JUNIOR"
                            ? "Junior"
                            : rank === "MID_LEVEL"
                              ? "Mid Level"
                              : "Senior"}
                        </p>
                      ) : (
                        <p className="text-[#A8A8A8] text-base md:text-lg">
                          Enter your Rank
                        </p>
                      )
                    }
                    onSelect={(value) => setRank(value)}
                    options={[
                      {
                        value: "JUNIOR",
                        label: "Junior",
                      },
                      {
                        value: "MID_LEVEL",
                        label: "Mid Level",
                      },
                      {
                        value: "SENIOR",
                        label: "Senior",
                      },
                    ]}
                  />
                  <div className="py-2 mb-9">
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full mt-[70px] text-lg rounded-md h-[51px] bg-[#333333] text-white disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {loading ? <Spin /> : "Apply"}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
