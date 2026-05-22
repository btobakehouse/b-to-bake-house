import { z } from "zod";

export const formSchema = z.object({
	fullname: z.string().min(2, {
		message: "Full name must be at least 2 characters.",
	}),

	email: z.string().email({
		message: "Enter a valid email.",
	}),

	phoneNumber: z
		.string()
		.min(10, { message: "Enter a valid phone number." })
		.max(10, { message: "Enter a valid phone number." }),

	message: z
		.string()
		.min(10, {
			message: "Message must be at least 10 characters.",
		})
		.max(500),
});
