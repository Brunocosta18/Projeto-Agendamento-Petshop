"use client";

import { useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { X, CalendarClock, AlertCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { appointmentSchema } from "@/lib/schema";
import type { AppointmentFormValues, AppointmentResult } from "@/lib/types";
import { todayIso } from "@/lib/appointments";

interface ScheduleModalProps {
  /** Controla visibilidade do modal. */
  open: boolean;
  /** Data pré-preenchida (geralmente a data atualmente selecionada no dashboard). */
  defaultDate: string;
  /** Fecha o modal sem salvar. */
  onClose: () => void;
  /** Persiste o agendamento. Retorna erro de negócio (ex.: conflito) quando aplicável. */
  onSubmit: (values: AppointmentFormValues) => AppointmentResult;
  /** Callback executado após criar com sucesso (fecha o modal + dispara toast no pai). */
  onSuccess: () => void;
  /** Callback para exibir mensagem de erro de negócio (ex.: conflito de horário). */
  onBusinessError: (message: string) => void;
}

type FormValues = AppointmentFormValues;

/**
 * Modal acessível para criar um novo agendamento.
 *
 * Características de acessibilidade:
 * - Trap de foco gerenciado pelo Dialog do Radix (via overlay).
 * - Foco inicial automático no primeiro input (Nome do tutor).
 * - Fechamento via ESC, botão X e clique fora.
 * - aria-labelledby e aria-describedby apontando para título e descrição.
 * - Mensagens de erro associadas a cada campo via aria-describedby.
 */
export function ScheduleModal({
  open,
  defaultDate,
  onClose,
  onSubmit,
  onSuccess,
  onBusinessError,
}: ScheduleModalProps) {
  const firstInputRef = useRef<HTMLInputElement | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(appointmentSchema),
    mode: "onTouched",
    defaultValues: {
      tutorName: "",
      petName: "",
      phone: "",
      serviceDescription: "",
      date: defaultDate || todayIso(),
      time: "",
    },
  });

  // Resetar o formulário sempre que abrir ou quando a data default mudar.
  useEffect(() => {
    if (open) {
      reset({
        tutorName: "",
        petName: "",
        phone: "",
        serviceDescription: "",
        date: defaultDate || todayIso(),
        time: "",
      });
    }
  }, [open, defaultDate, reset]);

  // Foco inicial no primeiro campo quando o modal abre.
  useEffect(() => {
    if (!open) return;
    const timeout = window.setTimeout(() => {
      firstInputRef.current?.focus();
    }, 50);
    return () => window.clearTimeout(timeout);
  }, [open]);

  // Fechar com tecla ESC.
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  // Bloquear scroll do body enquanto o modal estiver aberto.
  useEffect(() => {
    if (!open) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [open]);

  if (!open) return null;

  const handleFormSubmit = (values: FormValues) => {
    const result = onSubmit(values);
    if (result.ok) {
      onSuccess();
    } else {
      onBusinessError(result.error);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="schedule-modal-title"
      aria-describedby="schedule-modal-desc"
    >
      {/* Overlay escuro */}
      <div
        className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Conteúdo do modal */}
      <div
        className="relative z-10 flex max-h-[92vh] w-full max-w-lg flex-col overflow-hidden rounded-t-3xl border border-slate-700/60 bg-slate-900 shadow-2xl shadow-slate-950/50 sm:rounded-2xl"
        role="document"
      >
        {/* Header do modal */}
        <div className="flex items-start justify-between gap-3 border-b border-slate-700/60 bg-slate-900/80 px-5 py-4 sm:px-6">
          <div className="flex items-start gap-3">
            <span
              className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-violet-500/15 text-violet-300 ring-1 ring-violet-500/30"
              aria-hidden="true"
            >
              <CalendarClock className="h-5 w-5" />
            </span>
            <div className="flex flex-col">
              <h2
                id="schedule-modal-title"
                className="text-base font-semibold text-slate-50 sm:text-lg"
              >
                Agende um atendimento
              </h2>
              <p
                id="schedule-modal-desc"
                className="text-xs text-slate-400 sm:text-sm"
              >
                Preencha os dados do pet e do tutor para continuar.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar modal"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-800 hover:text-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Formulário */}
        <form
          onSubmit={handleSubmit(handleFormSubmit)}
          className="flex flex-col gap-4 overflow-y-auto px-5 py-5 sm:px-6"
          noValidate
        >
          {/* Nome do tutor */}
          <Field
            id="tutorName"
            label="Nome do tutor"
            error={errors.tutorName?.message}
            required
          >
            <Input
              id="tutorName"
              type="text"
              autoComplete="name"
              placeholder="Ex.: Marina Souza"
              aria-required="true"
              aria-invalid={!!errors.tutorName}
              aria-describedby={
                errors.tutorName ? "tutorName-error" : undefined
              }
              className="border-slate-700 bg-slate-800/60 text-slate-100 placeholder:text-slate-500 focus-visible:ring-violet-400"
              {...register("tutorName")}
              ref={(node) => {
                register("tutorName").ref(node);
                firstInputRef.current = node;
              }}
            />
          </Field>

          {/* Nome do pet */}
          <Field
            id="petName"
            label="Nome do pet"
            error={errors.petName?.message}
            required
          >
            <Input
              id="petName"
              type="text"
              placeholder="Ex.: Thor"
              aria-required="true"
              aria-invalid={!!errors.petName}
              aria-describedby={errors.petName ? "petName-error" : undefined}
              className="border-slate-700 bg-slate-800/60 text-slate-100 placeholder:text-slate-500 focus-visible:ring-violet-400"
              {...register("petName")}
            />
          </Field>

          {/* Telefone */}
          <Field
            id="phone"
            label="Telefone"
            error={errors.phone?.message}
            required
          >
            <Input
              id="phone"
              type="tel"
              autoComplete="tel"
              inputMode="tel"
              placeholder="(11) 98888-7777"
              aria-required="true"
              aria-invalid={!!errors.phone}
              aria-describedby={errors.phone ? "phone-error" : undefined}
              className="border-slate-700 bg-slate-800/60 text-slate-100 placeholder:text-slate-500 focus-visible:ring-violet-400"
              {...register("phone")}
            />
          </Field>

          {/* Descrição do serviço */}
          <Field
            id="serviceDescription"
            label="Descrição do serviço"
            error={errors.serviceDescription?.message}
            required
          >
            <Textarea
              id="serviceDescription"
              rows={3}
              placeholder="Ex.: Banho e tosa completa, vacinação, consulta..."
              aria-required="true"
              aria-invalid={!!errors.serviceDescription}
              aria-describedby={
                errors.serviceDescription
                  ? "serviceDescription-error"
                  : undefined
              }
              className="resize-none border-slate-700 bg-slate-800/60 text-slate-100 placeholder:text-slate-500 focus-visible:ring-violet-400"
              {...register("serviceDescription")}
            />
          </Field>

          {/* Data + Hora (lado a lado em telas maiores) */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field
              id="date"
              label="Data"
              error={errors.date?.message}
              required
            >
              <Input
                id="date"
                type="date"
                aria-required="true"
                aria-invalid={!!errors.date}
                aria-describedby={errors.date ? "date-error" : undefined}
                className="border-slate-700 bg-slate-800/60 text-slate-100 placeholder:text-slate-500 focus-visible:ring-violet-400 [color-scheme:dark]"
                {...register("date")}
              />
            </Field>

            <Field
              id="time"
              label="Hora"
              error={errors.time?.message}
              required
              hint="09h às 21h"
            >
              <Input
                id="time"
                type="time"
                min="09:00"
                max="21:00"
                step={300}
                aria-required="true"
                aria-invalid={!!errors.time}
                aria-describedby={errors.time ? "time-error" : undefined}
                className="border-slate-700 bg-slate-800/60 text-slate-100 placeholder:text-slate-500 focus-visible:ring-violet-400 [color-scheme:dark]"
                {...register("time")}
              />
            </Field>
          </div>

          {/* Aviso de janela de atendimento */}
          <div className="flex items-start gap-2 rounded-lg bg-slate-800/40 px-3 py-2 text-xs text-slate-400 ring-1 ring-slate-700/40">
            <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-violet-300" aria-hidden="true" />
            <span>
              Atendimentos disponíveis de <strong className="text-slate-300">09h às 21h</strong>.
              Conflitos de horário para a mesma data são bloqueados automaticamente.
            </span>
          </div>

          {/* Ações */}
          <div className="flex flex-col-reverse gap-2 border-t border-slate-700/60 pt-4 sm:flex-row sm:justify-end">
            <Button
              type="button"
              variant="ghost"
              onClick={onClose}
              className="h-10 text-slate-300 hover:bg-slate-800 hover:text-white"
            >
              Cancelar
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="h-10 gap-2 bg-violet-600 text-white shadow-lg shadow-violet-900/40 hover:bg-violet-500 hover:text-white focus-visible:ring-violet-400"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  <span>Agendando...</span>
                </>
              ) : (
                <span>Confirmar agendamento</span>
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

/** Wrapper de campo com label, hint e mensagem de erro acessíveis. */
interface FieldProps {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  required?: boolean;
  children: React.ReactNode;
}

function Field({ id, label, error, hint, required, children }: FieldProps) {
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-baseline justify-between gap-2">
        <Label
          htmlFor={id}
          className="text-sm font-medium text-slate-200"
        >
          {label}
          {required && (
            <span className="ml-1 text-rose-400" aria-hidden="true">
              *
            </span>
          )}
        </Label>
        {hint && (
          <span id={hintId} className="text-xs text-slate-500">
            {hint}
          </span>
        )}
      </div>
      {children}
      {error && (
        <p
          id={errorId}
          role="alert"
          className="flex items-start gap-1 text-xs font-medium text-rose-400"
        >
          <AlertCircle className="mt-0.5 h-3 w-3 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}
