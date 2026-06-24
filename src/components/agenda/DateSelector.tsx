"use client";

import { memo } from "react";
import { ChevronLeft, ChevronRight, CalendarDays, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { addDaysIso, formatRelativeDateLabel, todayIso } from "@/lib/appointments";

interface DateSelectorProps {
  /** ISO date corrente selecionada (YYYY-MM-DD). */
  selectedDate: string;
  /** Callback acionado ao trocar de data (incluindo navegação anterior/próximo). */
  onChange: (isoDate: string) => void;
  /** Abre o modal de novo agendamento. */
  onCreate: () => void;
}

/**
 * Cabeçalho da agenda. Permite navegar entre datas e disparar a criação
 * de um novo agendamento. Botões têm aria-labels descritivos para leitores
 * de tela e a área de navegação é um grupo com role apropriado.
 */
function DateSelectorBase({ selectedDate, onChange, onCreate }: DateSelectorProps) {
  const label = formatRelativeDateLabel(selectedDate);

  return (
    <header
      className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
      aria-label="Cabeçalho da agenda"
    >
      <div className="flex items-center gap-3">
        <div
          className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-500/15 text-violet-300 ring-1 ring-violet-500/30"
          aria-hidden="true"
        >
          <CalendarDays className="h-5 w-5" />
        </div>
        <div className="flex flex-col">
          <span className="text-xs font-medium uppercase tracking-wider text-slate-400">
            Mundo Pet · Agenda
          </span>
          <h1 className="text-lg font-semibold text-slate-50 sm:text-xl">
            {label}
          </h1>
        </div>
      </div>

      <div
        className="flex items-center gap-2"
        role="group"
        aria-label="Navegação de data e ações"
      >
        <div className="flex items-center gap-1 rounded-xl border border-slate-700/60 bg-slate-800/60 p-1">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="Dia anterior"
            onClick={() => onChange(addDaysIso(selectedDate, -1))}
            className="h-9 w-9 text-slate-300 hover:bg-slate-700/60 hover:text-white"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button
            type="button"
            variant="ghost"
            aria-label="Ir para hoje"
            onClick={() => onChange(todayIso())}
            className="h-9 px-3 text-xs font-medium text-slate-200 hover:bg-slate-700/60 hover:text-white"
          >
            Hoje
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="Próximo dia"
            onClick={() => onChange(addDaysIso(selectedDate, 1))}
            className="h-9 w-9 text-slate-300 hover:bg-slate-700/60 hover:text-white"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>

        <Button
          type="button"
          onClick={onCreate}
          className="h-10 gap-2 bg-violet-600 text-white shadow-lg shadow-violet-900/40 hover:bg-violet-500 hover:text-white focus-visible:ring-violet-400"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>Novo agendamento</span>
        </Button>
      </div>
    </header>
  );
}

export const DateSelector = memo(DateSelectorBase);
