/** @format */

"use client";
import Link from "next/link";
import React from "react";
import { Image } from "antd";
import FacebookIcon from "../icons/facebook";
import InstagramIcon from "../icons/instagram";
import LinkedinIcon from "../icons/linkedin";

export default function Footer() {
  const date = new Date();
  const year = date.getFullYear();
  return (
    <div className="mt-[136px] sm:mt-40">
      {/* <div className="border-t border-[#A8A8A8] mb-4 md:mb-9"></div> */}
      <div className="lg:pr-[130px] lg:pl-[118px] px-4 mb-4 md:mb-9 sm:block">
        <div className="border-b border-gray-300" />
      </div>
      <footer className="bg-[#333333] pt-12 sm:pt-8 pb-20 text-left text-[#E3E3E3] text-base md:text-lg w-full min-h-[520px] sm:min-h-[350px]">
        <div className="max-w-[1128px] mx-auto px-4 lg:px-0 lg:pt-[67px]">
          <div className="mb-4">
            <Link href={"/"}>
              <Image
                alt="Setapat Logo"
                src="/logo-light.png"
                width={"100%"}
                preview={false}
                className="max-w-[120px] lg:max-w-[150px] mx-auto lg:mx-0"
              />
            </Link>
          </div>

          <div className="flex items-start justify-center mx-auto lg:justify-normal gap-[13px] mb-[19px] md:gap-10 lg:mb-10">
            <div className="flex-1 lg:flex-[2]">
              <ul className="w-full text-right lg:text-left">
                <li className="mb-2 md:mb-0 hover:text-primary">
                  <Link href={"/about"}>
                    <p className="lg:text-[18px] text-[10px] sm:text-base">
                      About Setapat
                    </p>
                  </Link>
                </li>

                <li className="mb-2 md:mb-0 hover:text-primary">
                  <Link href={"/plans-pricing"}>
                    <p className="lg:text-[18px] lg:pt-[8px] text-[10px] sm:text-sm">
                      Plans & Pricing
                    </p>
                  </Link>
                </li>

                <li className="mb-2 md:mb-0 hover:text-primary">
                  <Link href={"/design-types"}>
                    <p className="lg:text-[18px] lg:pt-[8px] text-[10px] sm:text-sm">
                      Design Types & Categories
                    </p>
                  </Link>
                </li>

                <li className="mb-2 md:mb-0 hover:text-primary">
                  <Link href={"/help/font-and-image-license"}>
                    <p className="lg:text-[18px] lg:pt-[8px] text-[10px] sm:text-sm">
                      Font & Image License
                    </p>
                  </Link>
                </li>
              </ul>
            </div>

            {/*  */}
            <div className="lg:flex items-start flex-1 lg:flex-[4]">
              <div className="flex-1 lg:pl-10 lg:pr-20">
                <ul className="lg:flex lg:flex-col lg:gap-[8px]">
                  <li className="mb-2 md:mb-0 hover:text-primary">
                    <Link href={"/help/faqs"}>
                      <p className="lg:text-[18px] text-[10px] sm:text-base">
                        FAQs
                      </p>
                    </Link>
                  </li>

                  <li className="mb-2 md:mb-0 hover:text-primary">
                    <Link href={"/help/privacy-policy"}>
                      <p className="lg:text-[18px] text-[10px] sm:text-base">
                        Privacy Policy
                      </p>
                    </Link>
                  </li>

                  <li className="mb-2 md:mb-0 hover:text-primary">
                    <Link href={"/help/terms-of-service"}>
                      <p className="lg:text-[18px] text-[10px] sm:text-base">
                        Terms of Service
                      </p>
                    </Link>
                  </li>
                  <li className="mb-2 md:mb-0 hover:text-primary">
                    <Link href={"#"}>
                      <p className="lg:text-[18px] text-[10px] sm:text-base">
                        Refund Policy
                      </p>
                    </Link>
                  </li>
                </ul>
              </div>

              {/*  */}
              <div className="flex-[3] hidden lg:flex items-center gap-8">
                <p className="font-bold text-[12px] lg:text-[18px]">
                  Connect with Us
                </p>
                <div className="flex items-center gap-4">
                  <Link href={"/"} className="hover:text-primary">
                    <i className="text-white hover:text-primary">
                      <FacebookIcon />
                    </i>
                  </Link>

                  <Link
                    target="_blank"
                    href={"https://www.instagram.com/setapatofficial/"}
                    className="hover:text-primary"
                  >
                    <i className="text-white hover:text-primary">
                      <InstagramIcon />
                    </i>
                  </Link>
                  <Link
                    target="_blank"
                    href={
                      "https://x.com/setapatofficial?t=oLCG5vCNcdO78rFR8Wb47Q&s=35"
                    }
                  >
                    <p>
                      <i className="text-xl cursor-pointer bi bi-twitter"></i>
                    </p>
                  </Link>
                  <Link
                    target="_blank"
                    href={"https://www.linkedin.com/company/setapat/"}
                  >
                    <i className="text-white hover:text-primary">
                      <LinkedinIcon />
                    </i>
                  </Link>
                </div>
              </div>
            </div>
          </div>
          <div className="flex-[3] flex lg:hidden justify-center items-center gap-4">
            <p className="text-sm font-semibold sm:text-base">
              Connect with Us
            </p>
            <div className="flex items-center">
              <Link href={"/"}>
                <p className="mr-4">
                  <FacebookIcon />
                </p>
              </Link>
              <Link
                target="_blank"
                href={"https://www.linkedin.com/company/setapat/"}
              >
                <p className="mr-4">
                  <LinkedinIcon />
                </p>
              </Link>
              <Link
                target="_blank"
                href={"https://www.instagram.com/setapatofficial/"}
              >
                <p className="mr-4">
                  <InstagramIcon />
                </p>
              </Link>
              <Link
                target="_blank"
                href={
                  "https://x.com/setapatofficial?t=oLCG5vCNcdO78rFR8Wb47Q&s=35"
                }
              >
                <p className="mr-4">
                  <i className="text-xl cursor-pointer bi bi-twitter"></i>
                </p>
              </Link>
            </div>
          </div>
          <div className="text-[10px] lg:text-[18px] pt-[31px] lg:pt-20 text-center">
            <p className="">© Setapat {year} | All Rights Reserved</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
