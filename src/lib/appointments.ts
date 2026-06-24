import { format, isToday, isTomorrow, isYesterday, parseISO } from "date-fns";
import { ptBR } from "date-fns/locale";
import type { Appointment, Period, PeriodMeta } from "./types";

/**
 * Catálogo de turnos do Mundo Pet.
 * A ordem do array define a ordem de exibição na agenda.
 */
export const PERIODS: readonly PeriodMeta[] = [
  {
    key: "morning",
    label: "Manhã",
    windowLabel: "09h - 12h",
    startMinutes: 9 * 60,
    endMinutes: 12 * 60,
  },
  {
    key: "afternoon",
    label: "Tarde",
    windowLabel: "13h - 18h",
    startMinutes: 13 * 60,
    endMinutes: 18 * 60,
  },
  {
    key: "evening",
    label: "Noite",
    windowLabel: "18h - 21h",
    startMinutes: 18 * 60,
    endMinutes: 21 * 60,
  },
] as const;

/** Mapa auxiliar para acesso O(1) aos metadados por chave de turno. */
export const PERIOD_BY_KEY: Record<Period, PeriodMeta> = PERIODS.reduce(
  (acc, period) => {
    acc[period.key] = period;
    return acc;
  },
  {} as Record<Period, PeriodMeta>,
);

/**
 * Converte "HH:mm" para minutos desde a meia-noite.
 * Retorna 0 se o formato estiver fora do padrão esperado.
 */
export function timeToMinutes(time: string): number {
  const [h, m] = time.split(":").map(Number);
  if (Number.isNaN(h) || Number.isNaN(m)) return 0;
  return h * 60 + m;
}

/**
 * Determina o turno com base no horário do agendamento.
 * Regra de negócio: 09h-12h → manhã, 13h-18h → tarde, 18h-21h → noite.
 * Horários entre 12h e 13h (almoco) caem na manhã para visualização.
 */
export function resolvePeriod(time: string): Period {
  const minutes = timeToMinutes(time);
  if (minutes < 13 * 60) return "morning";
  if (minutes < 18 * 60) return "afternoon";
  return "evening";
}

/** Formata "2026-06-22" → "22/06/2026". */
export function formatBrazilianDate(isoDate: string): string {
  try {
    return format(parseISO(isoDate), "dd/MM/yyyy");
  } catch {
    return isoDate;
  }
}

/**
 * Rótulo relativo legível para o cabeçalho de data.
 * Ex.: "Hoje · dom, 22 de junho", "Amanhã · seg, 23 de junho", "qua, 24 de junho".
 */
export function formatRelativeDateLabel(isoDate: string): string {
  try {
    const parsed = parseISO(isoDate);
    const base = format(parsed, "EEE, d 'de' MMMM", { locale: ptBR });
    if (isToday(parsed)) return `Hoje · ${base}`;
    if (isTomorrow(parsed)) return `Amanhã · ${base}`;
    if (isYesterday(parsed)) return `Ontem · ${base}`;
    return base;
  } catch {
    return formatBrazilianDate(isoDate);
  }
}

/** Retorna a data de hoje em ISO (YYYY-MM-DD) respeitando o fuso local. */
export function todayIso(): string {
  return format(new Date(), "yyyy-MM-dd");
}

/** Soma dias a uma data ISO e retorna nova ISO. */
export function addDaysIso(isoDate: string, days: number): string {
  try {
    return format(
      new Date(parseISO(isoDate).getTime() + days * 24 * 60 * 60 * 1000),
      "yyyy-MM-dd",
    );
  } catch {
    return isoDate;
  }
}

/**
 * Filtra agendamentos pela data e agrupa por turno.
 * Ordena cada grupo cronologicamente por horário.
 */
export function groupAppointmentsByPeriod(
  appointments: Appointment[],
  isoDate: string,
): Record<Period, Appointment[]> {
  const groups: Record<Period, Appointment[]> = {
    morning: [],
    afternoon: [],
    evening: [],
  };

  for (const appt of appointments) {
    if (appt.date !== isoDate) continue;
    const period = resolvePeriod(appt.time);
    groups[period].push(appt);
  }

  (Object.keys(groups) as Period[]).forEach((key) => {
    groups[key].sort((a, b) => timeToMinutes(a.time) - timeToMinutes(b.time));
  });

  return groups;
}

/** Verifica conflito de horário para a mesma data. */
export function hasTimeConflict(
  appointments: Appointment[],
  date: string,
  time: string,
  ignoreId?: string,
): boolean {
  return appointments.some(
    (appt) =>
      appt.date === date &&
      appt.time === time &&
      (ignoreId === undefined || appt.id !== ignoreId),
  );
}
