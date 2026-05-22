"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { Textarea } from "@/components/ui/textarea";

interface ContactForm {
	fullName: string;
	email: string;
	phone: string;
	message: string;
}

const ContactForm = () => {
	const [status, setStatus] = useState<
		"idle" | "loading" | "success" | "error"
	>("idle");
	const [errorMsg, setErrorMsg] = useState("");
	const [form, setForm] = useState<ContactForm>({
		fullName: "",
		phone: "",
		email: "",
		message: "",
	});

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setStatus("loading");
		setErrorMsg("");

		try {
			const response = await fetch("/api/contact", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({
					name: form.fullName,
					email: form.email,
					phone: form.phone,
					message: form.message,
				}),
			});

			const data = await response.json();
			if (!response.ok) {
				throw new Error(data.error || "Something went wrong.");
			}

			setStatus("success");
			toast.success(data.message || "Message sent successfully!");
			setForm({ fullName: "", email: "", phone: "", message: "" });
		} catch (err) {
			setStatus("error");
			toast.error(err instanceof Error ? err.message : "Something went wrong.");
			setErrorMsg(err instanceof Error ? err.message : "Something went wrong.");
		}
	};

	return (
		<form
			onSubmit={handleSubmit}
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
						value={form.fullName}
						onChange={(e) => setForm({ ...form, fullName: e.target.value })}
						placeholder="Your name"
						aria-label="Name"
					/>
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
						value={form.email}
						onChange={(e) => setForm({ ...form, email: e.target.value })}
						placeholder="you@example.com"
						aria-label="Email"
					/>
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
						value={form.phone}
						onChange={(e) => setForm({ ...form, phone: e.target.value })}
						placeholder="+91 0123456789"
						aria-label="Phone"
					/>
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
						value={form.message}
						onChange={(e) => setForm({ ...form, message: e.target.value })}
						placeholder="Tell us about your needs..."
						aria-label="Tell us about your needs..."
					/>
				</div>
			</div>

			<div className="w-full">
				<Button
					type="submit"
					size="sm"
					className="w-full"
					disabled={status === "loading"}
				>
					{status === "loading" ? <Spinner /> : "Request Bulk Pricing"}
				</Button>
			</div>
		</form>
	);
};

export default ContactForm;
