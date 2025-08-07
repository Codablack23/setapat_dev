/** @format */

import { BackHeader2 } from "../../components/shared/BackHeader";
import LinedTitle from "../../profile/components/LinedTitle";
import Header from "../faqs/header";
// import Header from "../components/header";

export default function Page() {
	return (
		<section className="text-sm max-w-[1126px] mx-auto px-4 leading-6 sm:leading-normal  sm:text-lg font-light">
			<BackHeader2 title="Font and Image License" />

			<div className="mx-4 lg:mx-auto">
				<div className="lg:my-[5px] pt-0 mb-32">
					<LinedTitle
						title={<p className="font-medium">Font and Image Licenses</p>}
					/>
					<div>
						<p className="-mb-1">Setapat</p>
						<p>Font and Image License Notification</p>
					</div>
					<div className="my-3">
						<p className="-mb-1">Dear User,</p>
						<p>
							We would like to inform you that at Setapat, we take great pride
							in the designs we create for our products and services. We strive
							to provide you with high-quality visual content, including fonts
							and images, that enhance your experience and meet your needs. We
							believe in the importance of open-source initiatives and
							customization to foster creativity and collaboration within the
							design community. Therefore, we would like to clarify the license
							terms under which we provide fonts and images to our users:{" "}
						</p>
					</div>
					<div className="my-3">
						<h3 className="font-bold text-sm md:text-base">
							Open Source Fonts
						</h3>
						<p>
							{" "}
							The fonts we utilize for our designs are sourced from open-source
							repositories. These fonts are typically licensed under various
							open-source licenses, such as SIL Open Font License (OFL), Apache
							License, or GNU General Public License (GPL). These licenses allow
							you to use, modify, and distribute the fonts for personal and
							commercial projects, subject to certain conditions mentioned in
							the respective license agreement. Please refer to the specific
							font&apos;s license file or documentation for more information on
							its usage terms.{" "}
						</p>
					</div>
					<div className="my-3">
						<h3 className="font-bold text-sm md:text-base">Customized Fonts</h3>
						<p>
							{" "}
							While we utilize open-source fonts, we also employ customization
							techniques to tailor them to our specific design requirements. The
							customization may include adjustments to spacing, ligatures,
							glyphs, or other design elements. However, please note that any
							modifications or customizations made to the original open-source
							fonts are the exclusive property of Setapat. We kindly request
							that you do not redistribute or use these customized fonts for any
							other purpose without explicit permission from Setapat.
						</p>
					</div>
					<div className="my-3">
						<h3 className="font-bold text-sm md:text-base">
							Open source Images
						</h3>
						<p>
							Similarly, the images we use in our designs are sourced from
							open-source repositories, public domain platforms, or under
							Creative Commons licenses. These licenses may vary from image to
							image and may have specific requirements for attribution,
							non-commercial usage, or modifications. We encourage you to review
							the license associated with each image to ensure compliance with
							its terms. You may find the relevant license details in the
							accompanying metadata or on the platform where the image is
							sourced.{" "}
						</p>
					</div>
					<div className="my-3">
						<h3 className="font-bold text-sm md:text-base">
							Customized Images
						</h3>
						<p>
							To maintain the uniqueness and visual identity of our designs, we
							may apply modifications or customization to the original
							open-source or Creative Commons licensed images. These
							modifications may include cropping, color adjustments, overlays,
							or other creative techniques. However, similar to customized
							fonts, any modifications made to the original images by Setapat
							remain the exclusive property of our company. Redistribution or
							use of these customized images without explicit permission from
							Setapat is strictly prohibited.{" "}
						</p>
					</div>
					<div className="my-3">
						<p>
							We appreciate your understanding and compliance with these license
							terms. If you have any questions regarding the fonts or images we
							use, their licenses, or the customization process, please do not
							hesitate to contact us.{" "}
						</p>
					</div>
				</div>
			</div>
		</section>
	);
}
