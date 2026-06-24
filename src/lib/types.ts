/**
 * Tipagens estritas compartilhadas pelo sistema de agendamento do Mundo Pet.
 * Qualquer alteração de domínio deve ser refletida aqui antes de propagar para os componentes.
 */

/** Identificador único do agendamento (gerado via crypto.randomUUID()). */
export type AppointmentId = string;

/** ISO date (YYYY-MM-DD). Representa apenas o dia, sem horário. */
export type AppointmentDate = string;

/** Horário no formato 24h "HH:mm". */
export type AppointmentTime = string;

/** Turnos disponíveis na agenda do pet shop. */
export type Period = "morning" | "afternoon" | "evening";

/** Estrutura canônica de um agendamento. */
export interface Appointment {
  id: AppointmentId;
  date: AppointmentDate;
  time: AppointmentTime;
  tutorName: string;
  petName: string;
  phone: string;
  serviceDescription: string;
  createdAt: string;
}

/** Metadados de apresentação de cada turno. */
export interface PeriodMeta {
  key: Period;
  label: string;
  /** Janela de atendimento legível, ex.: "09h - 12h". */
  windowLabel: string;
  /** Hora inicial inclusiva em minutos (ex.: 9 * 60 = 540). */
  startMinutes: number;
  /** Hora final exclusiva em minutos (ex.: 12 * 60 = 720). */
  endMinutes: number;
}

/** Forma dos dados recebidos pelo formulário (antes de normalizar em Appointment). */
export interface AppointmentFormValues {
  tutorName: string;
  petName: string;
  phone: string;
  serviceDescription: string;
  date: AppointmentDate;
  time: AppointmentTime;
}

/** Resultado de uma operação que pode falhar por regra de negócio. */
export type AppointmentResult =
  | { ok: true; appointment: Appointment }
  | { ok: false; error: string };
