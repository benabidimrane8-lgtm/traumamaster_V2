import { cn } from "@/lib/utils/cn";
import type { InputHTMLAttributes, LabelHTMLAttributes, TextareaHTMLAttributes, SelectHTMLAttributes } from "react";

export function Label({ className, ...props }: LabelHTMLAttributes<HTMLLabelElement>) {
  return (
    <label
      className={cn("block text-sm font-medium text-paper-dim mb-2", className)}
      {...props}
    />
  );
}

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "w-full h-11 rounded-xl bg-ink-2 border border-white/10 px-4 text-sm text-paper placeholder:text-steel-dim outline-none transition-colors focus:border-clinical-blue/60",
        className,
      )}
      {...props}
    />
  );
}

export function Textarea({ className, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cn(
        "w-full rounded-xl bg-ink-2 border border-white/10 px-4 py-3 text-sm text-paper placeholder:text-steel-dim outline-none transition-colors focus:border-clinical-blue/60 resize-y min-h-[100px]",
        className,
      )}
      {...props}
    />
  );
}

export function Select({ className, children, ...props }: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      className={cn(
        "w-full h-11 rounded-xl bg-ink-2 border border-white/10 px-4 text-sm text-paper outline-none transition-colors focus:border-clinical-blue/60 appearance-none cursor-pointer",
        className,
      )}
      {...props}
    >
      {children}
    </select>
  );
}
