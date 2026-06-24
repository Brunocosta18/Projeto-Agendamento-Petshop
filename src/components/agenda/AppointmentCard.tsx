"use client";

import { memo } from "react";
import { Clock, Dog, User, Trash2, Stethoscope } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Appointment } from "@/lib/types";

interface AppointmentCardProps {
  appointment: Appointment;
  onDelete: (id: string) => void;
}

/**
 * Cartão individual de agendamento.
 * Apresenta horário em destaque, dados do pet/tutor e descrição do serviço.
 * O botão de exclusão usa aria-label descritivo e dispara confirmação visual via toast no pai.
 */
function AppointmentCardBase({ appointment, onDelete }: AppointmentCardProps) {
  const handleDelete = () => {
    onDelete(appointment.id);
  };

  return (
    <article
      className="group relative flex flex-col gap-3 rounded-2xl border border-slate-700/50 bg-slate-800/60 p-4 transition-colors hover:border-violet-500/40 hover:bg-slate-800/90 focus-within:border-violet-500/60 sm:flex-row sm:items-center sm:gap-4"
      aria-label={`Agendamento de ${appointment.petName} às ${appointment.time}`}
    >
      {/* Horário em destaque */}
      <div
        className="flex w-full shrink-0 items-center gap-2 sm:w-24 sm:flex-col sm:items-start sm:gap-1"
        aria-hidden="true"
      >
        <div className="flex items-center gap-1.5 text-violet-300">
          <Clock className="h-4 w-4" />
          <span className="text-xs font-medium uppercase tracking-wide text-slate-400 sm:hidden">
            Horário
          </span>
        </div>
        <span className="text-2xl font-semibold tabular-nums text-slate-50">
          {appointment.time}
        </span>
      </div>

      {/* Separador vertical em desktop */}
      <div
        className="hidden h-12 w-px bg-slate-700/60 sm:block"
        aria-hidden="true"
      />

      {/* Conteúdo principal */}
      <div className="flex flex-1 flex-col gap-2">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-100">
            <Dog className="h-4 w-4 text-violet-300" aria-hidden="true" />
            {appointment.petName}
          </span>
          <span className="inline-flex items-center gap-1.5 text-sm text-slate-300">
            <User className="h-4 w-4 text-slate-400" aria-hidden="true" />
            {appointment.tutorName}
          </span>
        </div>

        <p className="flex items-start gap-1.5 text-sm text-slate-400">
          <Stethoscope
            className="mt-0.5 h-4 w-4 shrink-0 text-slate-500"
            aria-hidden="true"
          />
          <span className="leading-relaxed">{appointment.serviceDescription}</span>
        </p>

        <p className="text-xs text-slate-500 sm:hidden">
          Telefone: {appointment.phone}
        </p>
      </div>

      {/* Ações */}
      <div className="flex shrink-0 items-center gap-2 sm:ml-auto">
        <span className="hidden text-xs text-slate-500 sm:inline" aria-hidden="true">
          {appointment.phone}
        </span>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={handleDelete}
          aria-label={`Excluir agendamento de ${appointment.petName} às ${appointment.time}`}
          className="h-9 w-9 text-slate-400 hover:bg-rose-500/15 hover:text-rose-300 focus-visible:ring-rose-400"
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>
    </article>
  );
}

export const AppointmentCard = memo(AppointmentCardBase);
