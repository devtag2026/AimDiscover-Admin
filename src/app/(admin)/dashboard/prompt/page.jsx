"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { MessageSquare, Key, Save } from "lucide-react";
import { BrutalistButton } from "@/components/common/BrutalistButton";
import { useSavePrompt,useGetPrompt } from "@/hooks/usePrompt";
export default function PromptAdminPage() {
  const [promptKey, setPromptKey] = useState("");

  const { mutate: savePrompt, isPending } = useSavePrompt();
  const { data: existingPrompt } = useGetPrompt(promptKey);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm();

  // Prefill textarea when prompt is fetched
  useEffect(() => {
    if (existingPrompt?.content) {
      setValue("content", existingPrompt.content);
    }
  }, [existingPrompt, setValue]);

  const onSubmit = (data) => {
    savePrompt({
      key: promptKey,
      content: data.content,
    });
  };

  return (
    <div className="p-6">
      <div className="max-w-4xl mx-auto">
        <div className="bg-[#0a0e0d] rounded-xl border border-[#1a2420] p-6">

          {/* Header */}
          <div className="mb-6">
            <h1 className="text-2xl font-semibold text-[#6ee7b7]">
              Prompt Management
            </h1>
            <p className="text-sm text-[#6b8877] mt-1">
              Create or update system prompts stored in database
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">

            {/* Prompt Key */}
            <div>
              <label className="block text-[13px] text-[#9cb3a3] mb-2 font-medium uppercase tracking-wider">
                Prompt Key
              </label>
              <div className="relative">
                <Key className="absolute left-3.5 top-3.5 text-[#4a5d52] w-4 h-4" />
                <input
                  type="text"
                  placeholder="e.g. onboarding_prompt"
                  value={promptKey}
                  onChange={(e) => setPromptKey(e.target.value)}
                  className={`w-full bg-[#0f1513] border ${
                    errors.key ? "border-[#ef4444]" : "border-[#1a2420]"
                  } text-white pl-10 pr-4 py-2.5 rounded-lg focus:outline-none focus:border-[#6ee7b7]`}
                />
              </div>
              {!promptKey && (
                <p className="text-[#6b8877] text-xs mt-1">
                  Enter a key to fetch or create a prompt
                </p>
              )}
            </div>

            {/* Prompt Content (Chat Box) */}
            <div>
              <label className="block text-[13px] text-[#9cb3a3] mb-2 font-medium uppercase tracking-wider">
                Prompt Content
              </label>
              <div className="relative">
                <MessageSquare className="absolute left-3.5 top-3.5 text-[#4a5d52] w-4 h-4" />
                <textarea
                  rows={8}
                  placeholder="Write your system prompt here..."
                  {...register("content", {
                    required: "Prompt content is required",
                  })}
                  className={`w-full bg-[#0f1513] border ${
                    errors.content ? "border-[#ef4444]" : "border-[#1a2420]"
                  } text-white placeholder-[#4a5d52] pl-10 pr-4 py-3 rounded-lg resize-none focus:outline-none focus:border-[#6ee7b7]`}
                />
              </div>
              {errors.content && (
                <p className="text-[#ef4444] text-sm mt-1">
                  {errors.content.message}
                </p>
              )}
            </div>

            {/* Save Button */}
            <div className="flex justify-end">
              <BrutalistButton
                type="submit"
                loading={isPending}
                loadingText="Saving..."
                icon={Save}
                disabled={!promptKey}
              >
                Save Prompt
              </BrutalistButton>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
