import { z } from "zod";
import {
  MAX_FILE_SIZE,
  ACCEPTED_PDF_TYPES,
  MAX_IMAGE_SIZE,
  ACCEPTED_IMAGE_TYPES,
} from "./constants";

export const UploadSchema = z.object({
  pdf: z
    .custom<File>()
    .refine((file) => file instanceof File, "PDF file is required")
    .refine(
      (file) => !(file instanceof File) || file.size <= MAX_FILE_SIZE,
      "PDF must be under 50MB",
    )
    .refine(
      (file) =>
        !(file instanceof File) || ACCEPTED_PDF_TYPES.includes(file.type),
      "Only PDF files are accepted",
    ),

  coverImage: z
    .custom<File>()
    .optional()
    .refine(
      (file) => !file || file.size <= MAX_IMAGE_SIZE,
      "Image must be under 10MB",
    )
    .refine(
      (file) => !file || ACCEPTED_IMAGE_TYPES.includes(file.type),
      "Only JPEG, PNG, or WebP images are accepted",
    ),

  title: z
    .string()
    .trim()
    .min(1, "Title is required")
    .max(200, "Title must be under 200 characters"),

  author: z
    .string()
    .trim()
    .min(1, "Author name is required")
    .max(200, "Author name must be under 200 characters"),

  voice: z.string().min(1, "Please select a voice"),
});
