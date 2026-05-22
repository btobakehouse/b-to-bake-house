import {
	IconBrandInstagram,
	IconBrandWhatsapp,
	IconClockHour5,
	IconMail,
	IconMapPin,
} from "@tabler/icons-react";
import type { Metadata } from "next";
import ContactForm from "./contact-form";

export const metadata: Metadata = {
	title: "Get in Touch | btobakehouse",
	description:
		"Get in touch with the btobakehouse team for your business needs.",
	alternates: {
		canonical: "/contact",
	},
	openGraph: {
		description: "Get in touch with the btobakehouse for your business needs.",
		url: "https://btobakehouse.com",
		siteName: "BtoBakehouse",
		locale: "en_US",
		type: "website",
	},
	twitter: {
		card: "summary_large_image",
		title: "BtoBakehouse",
		description: "Get in touch with the btobakehouse for your business needs.",
	},
};

const Contact = () => {
	return (
		<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-44">
			<div className="grid grid-cols-1 gap-12 lg:grid-cols-2 items-center">
				{/* left section */}
				<div className="flex flex-col gap-8">
					<div className="max-w-xl flex flex-col items-start gap-4 md:gap-6">
						<p className="text-primary text-xs md:text-sm tracking-[.25em] font-inter font-regular">
							GET IN TOUCH
						</p>
						<h2 className="text-3xl sm:text-4xl lg:text-6xl font-medium text-secondary font-serif-brand">
							Tell us what your business needs.
						</h2>
						<p className="md:mt-2 text-sm md:text-base text-secondary/75 font-inter font-regular">
							Share a few details and our team will reach out within one
							business day with a custom quote and sample plan.
						</p>
					</div>

					<div className="flex flex-col gap-3 md:gap-5">
						<ContactItem
							icon={<IconMail size={21} />}
							title="EMAIL"
							value="btobakehouse@gmail.com"
						/>
						<ContactItem
							icon={<IconBrandWhatsapp size={21} />}
							title="WHATSAPP"
							value="+91 9266619427"
						/>
						<ContactItem
							icon={<IconBrandInstagram size={21} />}
							title="INSTAGRAM"
							value="@btobakehouse"
						/>
						<ContactItem
							icon={<IconMapPin size={21} />}
							title="ADDRESS"
							value="A-48/33, DLF City Phase-1 Gurugram, Haryana – 122002 India"
						/>
						<ContactItem
							icon={<IconClockHour5 size={21} />}
							title="Business Hours"
							value="Mon–Sat · 9am – 7pm"
						/>
					</div>
				</div>

				{/* right: responsive form */}
				<div>
					<ContactForm />
				</div>
			</div>
		</div>
	);
};

function ContactItem({
	icon,
	title,
	value,
}: {
	icon: React.ReactNode;
	title: string;
	value: string;
}) {
	return (
		<div className="flex flex-row items-start gap-3">
			<div className="text-secondary/75 mt-1">{icon}</div>
			<div>
				<p className="tracking-[.25em] font-inter font-medium text-secondary/50 text-[11px] md:text-[13px] uppercase">
					{title}
				</p>
				<p className="text-sm md:text-base text-secondary/75 font-inter font-regular">
					{value}
				</p>
			</div>
		</div>
	);
}

export default Contact;
