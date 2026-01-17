"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/button";
import { Mail, CheckCircle, Loader2 } from "lucide-react";
import { submitRSVP } from "@/actions/rsvp";

interface RSVPFormProps {
  variant?: "bar" | "footer";
  customBg?: string;
}

export function RSVPForm({ variant = "bar", customBg }: RSVPFormProps) {
  const [state, action, isPending] = useActionState(submitRSVP, {
    message: "",
    success: false,
  });

  if (state.success) {
    return (
      <div
        className={`flex items-center gap-2 font-medium ${variant === "footer" ? "text-green-400" : "text-green-600"}`}
      >
        <CheckCircle className="w-5 h-5" />
        <span>{state.message}</span>
      </div>
    );
  }

  const isFooter = variant === "footer";

  return (
    <div className="w-full">
      <form
        action={action}
        className="flex flex-col items-start gap-4 w-full md:flex-row md:items-center"
      >
        <div
          className={`
                        flex items-center rounded-[8px] border relative
                        ${
                          isFooter
                            ? "flex-1 bg-white/10 backdrop-blur-md border-white/20 h-10 px-2 w-full"
                            : "w-full md:w-[606px] h-[60px] md:h-[72px] bg-[#E7E7E733] border-[#0000004A]"
                        }
                    `}
          style={customBg ? { backgroundColor: customBg } : undefined}
        >
          <div
            className={`flex items-center justify-center ${isFooter ? "pl-2 text-white/70" : "absolute left-[24px] text-[#4343434A]"}`}
          >
            <Mail
              className={
                isFooter
                  ? "w-5 h-5"
                  : "w-[24px] h-[24px] md:w-[33px] md:h-[26px]"
              }
            />
          </div>

          <input
            name="email"
            type="email"
            required
            placeholder={
              isFooter
                ? "Email"
                : "Enter your work email to confirm your attendance"
            }
            className={`
                            bg-transparent border-none focus:outline-none h-full
                            ${
                              isFooter
                                ? "flex-1 px-2 text-white placeholder:text-gray-300 w-full"
                                : "w-full pl-[60px] md:pl-[80px] pr-4 text-[16px] md:text-[20px] font-normal text-[#00000066] placeholder:text-[#00000066]"
                            }
                        `}
          />
        </div>

        <Button
          type="submit"
          disabled={isPending}
          className={`
                        ${
                          isFooter
                            ? "w-full md:w-auto h-10 px-6 bg-white text-black hover:bg-gray-100"
                            : "w-[170px] md:w-[279px] h-[60px] md:h-[72px] rounded-[8px] shadow-[0px_4px_4px_0px_#00000040] text-[20px] md:text-[24px] font-bold text-white leading-[100%]"
                        }
                    `}
          style={
            !isFooter
              ? {
                  background:
                    "linear-gradient(93.13deg, #F5AB40 2.21%, #F6B860 96.65%)",
                }
              : undefined
          }
        >
          {isPending ? <Loader2 className="animate-spin" /> : "RSVP Now"}
        </Button>
      </form>

      {state.message && !state.success && (
        <p className="text-red-500 text-sm mt-2 ml-1">{state.message}</p>
      )}
    </div>
  );
}
