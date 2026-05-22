"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import type { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { Textarea } from "@/components/ui/textarea";
import { formSchema } from "@/lib/validations/contact-schema";

const ContactForm = () => {
	const form = useForm<z.infer<typeof formSchema>>({
		resolver: zodResolver(formSchema),
		defaultValues: {
			fullname: "",
			email: "",
			phoneNumber: "",
			message: "",
		},
	});

	const onSubmit = async (values: z.infer<typeof formSchema>) => {
		try {
			const response = await fetch("/api/contact", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify(values),
			});

			const data = await response.json();
			if (!response.ok) {
				throw new Error(data.error || "Something went wrong.");
			}

			toast.success(data.message || "Message sent successfully!");
			form.reset();
		} catch (err) {
			toast.error(err instanceof Error ? err.message : "Something went wrong.");
		}
	};

	return (
		<form
			onSubmit={form.handleSubmit(onSubmit)}
			className="border border-border p-6 bg-white flex flex-col gap-6"
		>
			<div className="grid grid-cols-1 gap-4 md:grid-cols-2">
				<div>
					<label
						htmlFor="contact-name"
						className="tracking-[.25em] font-inter font-medium text-secondary/50 text-[11px] md:text-[13px] uppercase"
					>
						Name
					</label>
					<Input
						id="contact-name"
						{...form.register("fullname")}
						placeholder="Your name"
						aria-label="Name"
					/>

					{form.formState.errors.fullname && (
						<p className="text-sm text-red-500">
							{form.formState.errors.fullname.message}
						</p>
					)}
				</div>

				<div>
					<label
						htmlFor="contact-email"
						className="tracking-[.25em] font-inter font-medium text-secondary/50 text-[11px] md:text-[13px] uppercase"
					>
						Email
					</label>
					<Input
						id="contact-email"
						{...form.register("email")}
						placeholder="you@example.com"
						aria-label="Email"
					/>
					{form.formState.errors.email && (
						<p className="text-sm text-red-500">
							{form.formState.errors.email.message}
						</p>
					)}
				</div>

				<div>
					<label
						htmlFor="contact-phone"
						className="tracking-[.25em] font-inter font-medium text-secondary/50 text-[11px] md:text-[13px] uppercase"
					>
						Phone
					</label>
					<Input
						id="contact-phone"
						type="tel"
						{...form.register("phoneNumber")}
						placeholder="+91 0123456789"
						aria-label="Phone"
					/>
					{form.formState.errors.phoneNumber && (
						<p className="text-sm text-red-500">
							{form.formState.errors.phoneNumber.message}
						</p>
					)}
				</div>

				<div className="md:col-span-2">
					<label
						htmlFor="contact-notes"
						className="tracking-[.25em] font-inter font-medium text-secondary/50 text-[11px] md:text-[13px] uppercase"
					>
						Message
					</label>
					<Textarea
						id="contact-notes"
						{...form.register("message")}
						placeholder="Tell us about your needs..."
						aria-label="Tell us about your needs..."
					/>
					{form.formState.errors.message && (
						<p className="text-sm text-red-500">
							{form.formState.errors.message.message}
						</p>
					)}
				</div>
			</div>

			<div className="w-full">
				<Button
					type="submit"
					size="sm"
					className="w-full"
					disabled={form.formState.isSubmitting}
				>
					{form.formState.isSubmitting ? <Spinner /> : "Request Bulk Pricing"}
				</Button>
			</div>
		</form>
	);
};

export default ContactForm;
