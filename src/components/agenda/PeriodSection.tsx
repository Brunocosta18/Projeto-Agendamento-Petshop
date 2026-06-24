"use client";

import { memo } from "react";
import { Sunrise, Sunset, Moon, type LucideIcon } from "lucide-react";
import type { Appointment, Period, PeriodMeta } from "@/lib/types";
import { AppointmentCard } from "./AppointmentCard";

interface PeriodSectionProps {
  period: PeriodMeta;
  appointments: Appointment[];
  onDelete: (id: string) => void;
}

/** Mapa de ícones por turno para evitar lookup dinâmico em runtime. */
const PERIOD_ICONS: Record<Period, LucideIcon> = {
  morning: Sunrise,
  afternoon: Sunset,
  evening: Moon,
};

/** Classes de cor do "pill" de período por turno. */
const PERIOD_BADGE: Record<Period, string> = {
  morning:
    "bg-amber-500/15 text-amber-300 ring-1 ring-amber-500/30",
  afternoon:
    "bg-orange-500/15 text-orange-300 ring-1 ring-orange-500/30",
  evening:
    "bg-indigo-500/15 text-indigo-300 ring-1 ring-indigo-500/30",
};

/**
 * Seção que agrupa os agendamentos de um turno específico.
 * Renderiza cabeçalho com ícone, nome do período e janela de horários.
 * Quando não há agendamentos, exibe estado vazio amigável.
 */
function PeriodSectionBase({ period, appointments, onDelete }: PeriodSectionProps) {
  const Icon = PERIOD_ICONS[period.key];
  const count = appointments.length;

  return (
    <section
      aria-labelledby={`period-${period.key}-title`}
      className="flex flex-col gap-3"
    >
      <header className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span
            className={`inline-flex h-9 w-9 items-center justify-center rounded-lg ${PERIOD_BADGE[period.key]}`}
            aria-hidden="true"
          >
            <Icon className="h-5 w-5" />
          </span>
          <div className="flex flex-col">
            <h2
              id={`period-${period.key}-title`}
              className="text-base font-semibold text-slate-100"
            >
              {period.label}
            </h2>
            <span className="text-xs text-slate-400">{period.windowLabel}</span>
          </div>
        </div>

        <span
          className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-slate-800 px-2 text-xs font-medium text-slate-300 ring-1 ring-slate-700/60"
          aria-label={`${count} agendamento(s) no período da ${period.label.toLowerCase()}`}
        >
          {count}
        </span>
      </header>

      {count === 0 ? (
        <div
          className="flex flex-col items-center justify-center gap-1 rounded-2xl border border-dashed border-slate-700/50 bg-slate-900/40 px-4 py-8 text-center"
          role="status"
        >
          <p className="text-sm font-medium text-slate-300">
            Nenhum agendamento para este turno.
          </p>
          <p className="text-xs text-slate-500">
            Clique em “Novo agendamento” para começar.
          </p>
        </div>
      ) : (
        <ul className="flex flex-col gap-3" role="list">
          {appointments.map((appt) => (
            <li key={appt.id} role="listitem">
              <AppointmentCard appointment={appt} onDelete={onDelete} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export const PeriodSection = memo(PeriodSectionBase);
