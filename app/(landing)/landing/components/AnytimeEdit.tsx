import { Image } from "antd";

export default function AnyTimeEditSection() {
  return (
    <section className="bg-white py-11 relative z-20 h-[580px] sm:[530px] md:h-[500px]">
      <div className="main-container">
        <div className="flex gap-10 flex-col-reverse md:flex-row w-full mt-3 md:mt-7">
          <div className="flex-1">
            <Image
              preview={false}
              src="/images/anytime.png"
              className="mx-auto text-center md:text-left md:mx-0"
              alt=""
            />
          </div>
          <div className="flex-1 md:mt-16">
            <div className="md:max-w-md mx-auto text-center md:text-left">
              <h1 className="text-[28px] md:text-[42px] leading-tight py-2 text-secondary font-black">
                Anytime,
                <br className="hidden md:block" /> Anyday Edit
              </h1>
              <p className="md:text-xl md:max-w-xs text-secondary font-light">
                With just a lower fee, you can re-edit your past designs. Design
                is available 24/7 under the order history session.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
