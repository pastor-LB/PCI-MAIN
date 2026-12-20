import { z } from "zod";

export const getHelpSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  phone: z.string().min(10, "Enter a valid phone number"),
  email: z.string().email("Enter a valid email").optional().or(z.literal("")),
  address: z.string().optional().or(z.literal("")),
  city: z.string().optional().or(z.literal("")),
  zip: z.string().regex(/^\d{5}$/, "Enter a valid 5-digit ZIP code"),
  householdSize: z.string().min(1, "Household size is required"),
  helpType: z.array(z.string(), { error: "Select at least one type of help" }).min(1, "Select at least one type of help"),
  status: z.enum(["new", "returning"], {
    message: "Please select new or returning",
  }),
  bestTime: z.string().optional().or(z.literal("")),
  notes: z.string().max(500, "Notes must be 500 characters or fewer").optional().or(z.literal("")),
  smsConsent: z.boolean().optional(),
  honeypot: z.string().max(0).optional().or(z.literal("")),
});

export type GetHelpFormData = z.infer<typeof getHelpSchema>;

export const volunteerSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Enter a valid email"),
  phone: z.string().min(10, "Enter a valid phone number"),
  street: z.string().min(1, "Street address is required"),
  street2: z.string().optional().or(z.literal("")),
  city: z.string().min(1, "City is required"),
  state: z.string().min(1, "State is required"),
  zip: z.string().regex(/^\d{5}(-\d{4})?$/, "Enter a valid ZIP code"),
  birthDate: z.string().min(1, "Birth date is required"),
  interests: z.array(z.string(), { error: "Select at least one area of interest" }).min(1, "Select at least one area of interest"),
  availability: z.array(z.string(), { error: "Select at least one availability option" }).min(1, "Select at least one availability option"),
  volunteeredBefore: z.enum(["yes", "no"], {
    message: "Please select yes or no",
  }),
  about: z
    .string()
    .min(50, "Please tell us a bit more (at least 50 characters)")
    .max(1000, "Please keep this under 1000 characters"),
  skills: z.string().min(1, "Please list any special skills (or write \"None\")").max(1000, "Please keep this under 1000 characters"),
  referenceName: z.string().min(1, "Reference name is required"),
  referencePhone: z.string().min(10, "Enter a valid phone number"),
  emergencyContactFirstName: z.string().min(1, "Emergency contact first name is required"),
  emergencyContactLastName: z.string().min(1, "Emergency contact last name is required"),
  emergencyContactPhone: z.string().min(10, "Enter a valid phone number"),
  hearAboutUs: z.string().min(1, "Please tell us how you heard about us"),
  agreeToRelease: z.literal(true, { error: "You must agree to the release to submit" }),
  honeypot: z.string().max(0).optional().or(z.literal("")),
});

export type VolunteerFormData = z.infer<typeof volunteerSchema>;

export const contactSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Enter a valid email"),
  phone: z.string().optional().or(z.literal("")),
  subject: z.string().min(1, "Please choose a subject"),
  message: z
    .string()
    .min(20, "Message must be at least 20 characters")
    .max(2000, "Message must be 2000 characters or fewer"),
  honeypot: z.string().max(0).optional().or(z.literal("")),
});

export type ContactFormData = z.infer<typeof contactSchema>;

export const newsletterSchema = z.object({
  email: z.string().email("Enter a valid email"),
  firstName: z.string().optional().or(z.literal("")),
});

export type NewsletterFormData = z.infer<typeof newsletterSchema>;

export const feedbackSchema = z.object({
  firstName: z.string().max(50, "Please keep this under 50 characters / Máximo 50 caracteres").optional().or(z.literal("")),
  visitDate: z.string().optional().or(z.literal("")),
  rating: z.enum(["1", "2", "3", "4", "5"], { message: "Please choose a rating / Elija una calificación" }),
  comment: z
    .string()
    .min(1, "Please tell us about your experience / Cuéntenos sobre su experiencia")
    .max(1000, "Please keep this under 1000 characters / Máximo 1000 caracteres"),
  okToShare: z.boolean().optional(),
  honeypot: z.string().max(0).optional().or(z.literal("")),
});

export type FeedbackFormData = z.infer<typeof feedbackSchema>;
