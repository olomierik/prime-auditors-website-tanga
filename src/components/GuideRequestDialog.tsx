import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { Download, Loader2, CheckCircle2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog";
import { supabase } from "@/integrations/supabase/client";

/**
 * Captures a lead in exchange for the "Setting Up in Tanzania" investor guide.
 *
 * The guide itself is not written yet, so this does not promise an immediate
 * download — it records the request and says the guide will be sent. That keeps
 * the CTA honest while the lead list starts building; when the PDF exists, swap
 * the confirmation for a direct download link.
 *
 * Requests are stored in consultation_requests (the table the contact form
 * already uses) with a marker in the message field, so no migration is needed.
 */

type FormData = { name: string; email: string; company?: string };

const GuideRequestDialog = () => {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const schema = z.object({
    name: z.string().min(2, { message: t("contact.errors.name") }),
    email: z.string().email({ message: t("contact.errors.email") }),
    company: z.string().optional(),
  });

  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    setSubmitting(true);
    try {
      const { error } = await supabase.from("consultation_requests").insert([
        {
          name: data.name,
          email: data.email,
          company_name: data.company || null,
          // The table requires a phone number, but asking for one on a guide
          // download costs more conversions than the number is worth. Reply
          // to the email address instead.
          phone_number: "",
          message: "[Guide request] Setting Up in Tanzania — investor guide",
        },
      ]);
      if (error) throw error;
      setDone(true);
      reset();
    } catch {
      toast.error(t("guide.error"));
    } finally {
      setSubmitting(false);
    }
  };

  const close = (next: boolean) => {
    setOpen(next);
    if (!next) setDone(false);
  };

  return (
    <Dialog open={open} onOpenChange={close}>
      <DialogTrigger asChild>
        <button className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-white/30 hover:border-white hover:bg-white/10 text-white font-montserrat font-semibold text-sm uppercase tracking-wide px-7 py-3.5 rounded-md transition-all duration-200">
          <Download className="w-4 h-4" />
          {t("fi.hero.cta2")}
        </button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-md">
        {done ? (
          <div className="text-center py-4">
            <CheckCircle2 className="w-12 h-12 text-prime-gold mx-auto mb-4" />
            <DialogTitle className="font-serif text-prime-blue text-lg mb-2">
              {t("guide.doneTitle")}
            </DialogTitle>
            <DialogDescription className="text-sm text-gray-500 font-open-sans leading-relaxed">
              {t("guide.doneBody")}
            </DialogDescription>
          </div>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle className="font-serif text-prime-blue">{t("guide.title")}</DialogTitle>
              <DialogDescription className="text-sm text-gray-500 font-open-sans leading-relaxed">
                {t("guide.body")}
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mt-2">
              <div>
                <Input placeholder={t("contact.namePlaceholder")} {...register("name")} />
                {errors.name && <p className="text-xs text-destructive mt-1.5">{errors.name.message}</p>}
              </div>
              <div>
                <Input type="email" placeholder={t("contact.emailPlaceholder")} {...register("email")} />
                {errors.email && <p className="text-xs text-destructive mt-1.5">{errors.email.message}</p>}
              </div>
              <div>
                <Input placeholder={t("contact.companyPlaceholder")} {...register("company")} />
              </div>

              <Button
                type="submit"
                disabled={submitting}
                className="w-full bg-prime-gold hover:bg-prime-gold-bright text-prime-blue font-montserrat font-bold uppercase tracking-wide"
              >
                {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : t("guide.submit")}
              </Button>

              <p className="text-[11px] text-gray-400 font-open-sans leading-relaxed text-center">
                {t("guide.privacy")}
              </p>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default GuideRequestDialog;
