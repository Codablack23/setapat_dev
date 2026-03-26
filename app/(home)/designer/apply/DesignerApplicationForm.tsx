"use client";
import {
  ChangeEventHandler,
  FormEventHandler,
  InputHTMLAttributes,
  useState,
} from "react";
import { notification } from "antd";
import {
  SpecificationPicker,
  WorkingDayPicker,
  WorkingHourPicker,
  DesignToolPicker
} from "./ItemPicker";
import { SetapatDropDown } from "@/app/(home)/components/shared/SetapatDropDown";
import { DesignerApplicationService } from "@/services/Application";
import { useRouter } from "next/navigation";
import Spinner from "../../components/Spinner";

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
        className="font-normal px-3 text-[#A8A8A8] text-base"
      >
        {label} {required && <span>*</span>}
      </label>
      <input
        required={required}
        className={
          overrideClass
            ? className
            : `${className} w-full px-3 h-[48px] placeholder:text-[#A8A8A8] text-lg font-light rounded-md border border-[#707070]`
        }
        {...props}
      />
    </div>
  );
}

interface FormData {
  designer_specifications: string[];
  rank: string;
  resume_link: string;
  portfolio_link: string;
  working_days: string[];
  opens_at: string;
  closes_at: string;
  tools: string[];
}

export default function ApplicationForm() {
  const [notificationApi, context] = notification.useNotification();
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  const [formData, setFormData] = useState<FormData>({
    designer_specifications: [],
    rank: "JUNIOR",
    resume_link: "",
    portfolio_link: "",
    working_days: [],
    opens_at: "09:00",
    closes_at: "18:00",
    tools: [],
  });

  const handleInput: ChangeEventHandler<HTMLInputElement> = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };
  const handleUpdate = (data: Partial<typeof formData>) => {
    setFormData((prev) => ({
      ...prev,
      ...data,
    }));
  };

  const handleSubmit: FormEventHandler<HTMLFormElement> = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await DesignerApplicationService.apply(formData);
      if (res.status != "success") {
        throw new Error(res.message);
      }

      router.push("/designer/submitted");
    } catch (error) {
      const description =
        (error as Error)?.message ??
        "An error occurred could not submit designer application";
      notificationApi.error({
        message: "Application Failed",
        description,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {context}
      <div className="max-w-[650px] border border-black rounded-lg py-5 mx-auto">
        <form onSubmit={handleSubmit} className=" max-w-[539px] mx-auto">
          <p className="font-bold text-3xl mb-[57px] text-center">
            Designer Application
          </p>
          <div className="mt-[66px]">
            <div className="my-2 gap-2 space-y-[6px]">
              <div className="my-2 w-full">
                <label
                  htmlFor=""
                  className="font-normal px-3 text-[#A8A8A8] text-base"
                >
                  Design Specifications <span>*</span>
                </label>
                <SpecificationPicker
                  value={formData.designer_specifications}
                  handleSelect={(value) =>
                    handleUpdate({ designer_specifications: value })
                  }
                />
              </div>
              <div className="my-2 px-3 w-full">
                <label
                  htmlFor=""
                  className="font-normal text-[#A8A8A8] text-base"
                >
                  Working Days <span>*</span>
                </label>
                <WorkingDayPicker
                  value={formData.working_days}
                  handleSelect={(value) =>
                    handleUpdate({ working_days: value })
                  }
                />
              </div>
              <div className="my-2 px-3 w-full">
                <label
                  htmlFor=""
                  className="font-normal text-[#A8A8A8] text-base"
                >
                  Working Hours <span>*</span>
                </label>
                <WorkingHourPicker 
                  opensAt={formData.opens_at}
                  setOpensAt={(val) => handleUpdate({ opens_at: val })}
                  closesAt={formData.closes_at}
                  setClosesAt={(val) => handleUpdate({ closes_at: val })}
                />
              </div>

              <div className="my-2 px-3 w-full">
                <label
                  htmlFor=""
                  className="font-normal text-[#A8A8A8] text-base"
                >
                  Design Tools <span>*</span>
                </label>
                <DesignToolPicker
                  value={formData.tools}
                  handleSelect={(value) => handleUpdate({ tools: value })}
                />
              </div>

              <InputField
                name="resume_link"
                required
                onChange={handleInput}
                placeholder="Enter your Resume link"
                label="Resume Link"
              />
              <InputField
                name="portfolio_link"
                onChange={handleInput}
                required
                placeholder="Enter your Portfolio link"
                label="Portfolio Link"
              />
              <div>
                <label className="font-normal px-3 text-[#A8A8A8] text-base">
                  Designer Rank <span>*</span>
                </label>
                <SetapatDropDown
                  value={formData.rank}
                  label={
                    <p className="text-[#A8A8A8] text-lg font-light ">
                      Enter your Rank
                    </p>
                  }
                  onSelect={(rank) => handleUpdate({
                    rank
                  })}
                  options={[
                    {
                      value: "JUNIOR",
                      label: "Junior",
                    },
                    {
                      value: "MID",
                      label: "Mid Level",
                    },
                    {
                      value: "SENIOR",
                      label: "Senior",
                    },
                  ]}
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full mt-[70px] flex items-center justify-center text-lg rounded-md h-[51px] bg-[#333333] text-white"
                >
                  {loading ? <Spinner /> : <span>Apply</span>}
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </>
  );
}
