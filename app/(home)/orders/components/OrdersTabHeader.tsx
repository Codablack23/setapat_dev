/** @format */

const tablist = [
  { id: 1, type: "pending", slug: "pending", disabled: false, miniSlug: "" },
  {
    id: 2,
    type: "billing",
    slug: "billing",
    disabled: true,
    miniSlug: "coming soon",
  },
  {
    id: 3,
    type: "order history",
    slug: "history",
    disabled: false,
    miniSlug: "",
  },
];

interface OrdersTabHeaderProps {
  activeTab: string;
  source?: "page" | "order_details";
  setActiveTab: (active: string) => void;
}

export default function OrdersTabHeader({
  source = "page",
  ...props
}: OrdersTabHeaderProps) {
  const { activeTab, setActiveTab } = props;
  const selectTab = (activeTab: string) => {
    if (activeTab == "history" && source == "order_details") {
      return () => {};
    }

    return () => setActiveTab(activeTab);
  };
  return (
    <ul className="flex justify-center gap-[2px] sm:gap-3">
      {tablist.map((tab) =>
        tab.disabled ? (
          <li
            className={`flex-1 h-12 pt-4 md:pt-4 sm:h-20 flex lg:items-center justify-center text-center cursor-not-allowed border-b-[4px] sm:border-b-8 transition-all ${
              activeTab == tab.type.toLowerCase()
                ? "border-yellow-400"
                : "border-gray-500 opacity-50"
            } py-1 lg:py-3 bg-gray-200`}
            key={tab.id}
          >
           {tab.miniSlug && (
			 <div className="lg:pt-4">
              <p className="text-xs  leading-3 sm:leading-6 sm:text-lg sm:font-medium uppercase">
                {tab.type}
              </p>
              <p className="-mt-3 sm:-mt-2">
                <span className="inline-block text-[6px] leading-[10px] sm:leading-3 sm:text-[10px] rounded-full sm:text-sm py-[0px]  px-3 sm:px-6 uppercase sm:p-1 text-primary sm:text-white bg-black ">
                  {tab.miniSlug}
                </span>
              </p>
            </div>
		   )}
          </li>
        ) : (
          <li
            onClick={selectTab(tab.slug)}
            className={`flex-1 h-12 sm:h-20 flex cursor-pointer items-center justify-center text-center border-b-[4px] sm:border-b-8 transition-all ${
              activeTab == tab.slug.toLowerCase()
                ? "border-yellow-400"
                : "border-gray-500 opacity-50"
            } bg-gray-200`}
            key={tab.id}
          >
            <div>
              <p className="text-xs  leading-3 sm:leading-6 sm:text-lg sm:font-medium uppercase">
                {tab.type}
              </p>
            </div>
          </li>
        )
      )}
    </ul>
  );
}
