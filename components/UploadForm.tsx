"use client";

import { useState, useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Upload, ImageIcon, X } from "lucide-react";

import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import LoadingOverlay from "@/components/LoadingOverlay";
import { UploadSchema } from "@/lib/zod";
import { voiceOptions, voiceCategories, DEFAULT_VOICE } from "@/lib/constants";
import type { BookUploadFormValues } from "@/types";

const UploadForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [pdfName, setPdfName] = useState<string | null>(null);
  const [coverName, setCoverName] = useState<string | null>(null);

  const pdfInputRef = useRef<HTMLInputElement>(null);
  const coverInputRef = useRef<HTMLInputElement>(null);

  const form = useForm<BookUploadFormValues>({
    resolver: zodResolver(UploadSchema),
    defaultValues: {
      title: "",
      author: "",
      voice: DEFAULT_VOICE,
    },
  });

  const selectedVoice = form.watch("voice");

  const onSubmit = async (values: BookUploadFormValues) => {
    setIsSubmitting(true);
    try {
      // TODO: implement actual upload logic
      console.log("Submitting:", values);
      await new Promise((r) => setTimeout(r, 3000));
    } catch (error) {
      console.error("Upload failed:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {isSubmitting && (
        <LoadingOverlay
          steps={["Uploading PDF…", "Extracting text…", "Generating segments…"]}
        />
      )}

      <div className="new-book-wrapper">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            {/* ── PDF File Upload ── */}
            <FormField
              control={form.control}
              name="pdf"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="form-label">Book PDF File</FormLabel>
                  <FormControl>
                    <div>
                      <input
                        ref={pdfInputRef}
                        type="file"
                        accept=".pdf,application/pdf"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            field.onChange(file);
                            setPdfName(file.name);
                          }
                        }}
                      />

                      {!pdfName ? (
                        <div
                          className="upload-dropzone border-2 border-dashed border-(--border-medium)"
                          onClick={() => pdfInputRef.current?.click()}
                        >
                          <Upload className="upload-dropzone-icon" />
                          <p className="upload-dropzone-text">
                            Click to upload PDF
                          </p>
                          <p className="upload-dropzone-hint">
                            PDF file (max 50MB)
                          </p>
                        </div>
                      ) : (
                        <div className="upload-dropzone upload-dropzone-uploaded border-2 border-dashed border-[#8B7355]">
                          <div className="flex items-center gap-3">
                            <p className="upload-dropzone-text font-semibold">
                              {pdfName}
                            </p>
                            <button
                              type="button"
                              className="upload-dropzone-remove"
                              onClick={(e) => {
                                e.stopPropagation();
                                field.onChange(undefined);
                                setPdfName(null);
                                if (pdfInputRef.current)
                                  pdfInputRef.current.value = "";
                              }}
                            >
                              <X className="w-5 h-5" />
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* ── Cover Image Upload ── */}
            <FormField
              control={form.control}
              name="coverImage"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="form-label">
                    Cover Image (Optional)
                  </FormLabel>
                  <FormControl>
                    <div>
                      <input
                        ref={coverInputRef}
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            field.onChange(file);
                            setCoverName(file.name);
                          }
                        }}
                      />

                      {!coverName ? (
                        <div
                          className="upload-dropzone border-2 border-dashed border-(--border-medium)"
                          onClick={() => coverInputRef.current?.click()}
                        >
                          <ImageIcon className="upload-dropzone-icon" />
                          <p className="upload-dropzone-text">
                            Click to upload cover image
                          </p>
                          <p className="upload-dropzone-hint">
                            Leave empty to auto-generate from PDF
                          </p>
                        </div>
                      ) : (
                        <div className="upload-dropzone upload-dropzone-uploaded border-2 border-dashed border-[#8B7355]">
                          <div className="flex items-center gap-3">
                            <p className="upload-dropzone-text font-semibold">
                              {coverName}
                            </p>
                            <button
                              type="button"
                              className="upload-dropzone-remove"
                              onClick={(e) => {
                                e.stopPropagation();
                                field.onChange(undefined);
                                setCoverName(null);
                                if (coverInputRef.current)
                                  coverInputRef.current.value = "";
                              }}
                            >
                              <X className="w-5 h-5" />
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* ── Title ── */}
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="form-label">Title</FormLabel>
                  <FormControl>
                    <input
                      {...field}
                      className="form-input border border-(--border-subtle)"
                      placeholder="ex: Rich Dad Poor Dad"
                      disabled={isSubmitting}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* ── Author ── */}
            <FormField
              control={form.control}
              name="author"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="form-label">Author Name</FormLabel>
                  <FormControl>
                    <input
                      {...field}
                      className="form-input border border-(--border-subtle)"
                      placeholder="ex: Robert Kiyosaki"
                      disabled={isSubmitting}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* ── Voice Selector ── */}
            <FormField
              control={form.control}
              name="voice"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="form-label">
                    Choose Assistant Voice
                  </FormLabel>
                  <FormControl>
                    <div className="space-y-5">
                      {/* Male Voices */}
                      <div>
                        <p className="text-sm font-medium text-(--text-secondary) mb-3">
                          Male Voices
                        </p>
                        <div className="voice-selector-options">
                          {voiceCategories.male.map((key) => {
                            const voice =
                              voiceOptions[key as keyof typeof voiceOptions];
                            const isSelected = selectedVoice === key;
                            return (
                              <label
                                key={key}
                                className={`voice-selector-option ${
                                  isSelected
                                    ? "voice-selector-option-selected"
                                    : "voice-selector-option-default"
                                }`}
                              >
                                <input
                                  type="radio"
                                  className="sr-only"
                                  value={key}
                                  checked={isSelected}
                                  onChange={() => field.onChange(key)}
                                  disabled={isSubmitting}
                                />
                                <div className="flex flex-col items-start">
                                  <span className="flex items-center gap-2">
                                    <span
                                      className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                                        isSelected
                                          ? "border-[#663820]"
                                          : "border-(--border-medium)"
                                      }`}
                                    >
                                      {isSelected && (
                                        <span className="w-2 h-2 rounded-full bg-[#663820]" />
                                      )}
                                    </span>
                                    <span className="font-semibold text-(--text-primary)">
                                      {voice.name}
                                    </span>
                                  </span>
                                  <span className="text-xs text-(--text-secondary) mt-1 ml-6">
                                    {voice.description}
                                  </span>
                                </div>
                              </label>
                            );
                          })}
                        </div>
                      </div>

                      {/* Female Voices */}
                      <div>
                        <p className="text-sm font-medium text-(--text-secondary) mb-3">
                          Female Voices
                        </p>
                        <div className="voice-selector-options">
                          {voiceCategories.female.map((key) => {
                            const voice =
                              voiceOptions[key as keyof typeof voiceOptions];
                            const isSelected = selectedVoice === key;
                            return (
                              <label
                                key={key}
                                className={`voice-selector-option ${
                                  isSelected
                                    ? "voice-selector-option-selected"
                                    : "voice-selector-option-default"
                                }`}
                              >
                                <input
                                  type="radio"
                                  className="sr-only"
                                  value={key}
                                  checked={isSelected}
                                  onChange={() => field.onChange(key)}
                                  disabled={isSubmitting}
                                />
                                <div className="flex flex-col items-start">
                                  <span className="flex items-center gap-2">
                                    <span
                                      className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                                        isSelected
                                          ? "border-[#663820]"
                                          : "border-(--border-medium)"
                                      }`}
                                    >
                                      {isSelected && (
                                        <span className="w-2 h-2 rounded-full bg-[#663820]" />
                                      )}
                                    </span>
                                    <span className="font-semibold text-(--text-primary)">
                                      {voice.name}
                                    </span>
                                  </span>
                                  <span className="text-xs text-(--text-secondary) mt-1 ml-6">
                                    {voice.description}
                                  </span>
                                </div>
                              </label>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* ── Submit ── */}
            <button type="submit" className="form-btn" disabled={isSubmitting}>
              {isSubmitting ? "Processing…" : "Begin Synthesis"}
            </button>
          </form>
        </Form>
      </div>
    </>
  );
};

export default UploadForm;
