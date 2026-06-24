"use client";

import { useCallback, useMemo, useState } from "react";
import { CalendarX2 } from "lucide-react";
import { DateSelector } from "./DateSelector";
import { PeriodSection } from "./PeriodSection";
import { ScheduleModal } from "./ScheduleModal";
import { useAppointments } from "@/hooks/use-appointments";
import { useToast } from "@/hooks/use-toast";
import {
  PERIODS,
  groupAppointmentsByPeriod,
  todayIso,
} from "@/lib/appointments";
import type { AppointmentFormValues } from "@/lib/types";

/**
 * Componente pai da agenda do Mundo Pet.
 * Gerencia:
 * - Data atualmente selecionada (filtra agendamentos exibidos).
 * - Estado de abertura do modal de novo agendamento.
 * - Delegação de criação/remoção para o hook useAppointments.
 * - Feedback via toasts (sucesso, erro de negócio, exclusão).
 */
export function AgendaDashboard() {
  const { appointments, createAppointment, deleteAppointment } = useAppointments();
  const { toast } = useToast();

  const [selectedDate, setSelectedDate] = useState<string>(todayIso());
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  // Filtra e agrupa por turno sempre que appointments ou selectedDate mudam.
  const grouped = useMemo(
    () => groupAppointmentsByPeriod(appointments, selectedDate),
    [appointments, selectedDate],
  );

  const totalForDay = useMemo(
    () =>
      grouped.morning.length +
      grouped.afternoon.length +
      grouped.evening.length,
    [grouped],
  );

  const handleOpenModal = useCallback(() => {
    setIsModalOpen(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setIsModalOpen(false);
  }, []);

  const handleSubmit = useCallback(
    (values: AppointmentFormValues) => {
      return createAppointment(values);
    },
    [createAppointment],
  );

  const handleSuccess = useCallback(() => {
    setIsModalOpen(false);
    toast({
      title: "Agendamento criado!",
      description: "O atendimento foi adicionado à agenda com sucesso.",
    });
  }, [toast]);

  const handleBusinessError = useCallback(
    (message: string) => {
      toast({
        variant: "destructive",
        title: "Não foi possível agendar",
        description: message,
      });
    },
    [toast],
  );

  const handleDelete = useCallback(
    (id: string) => {
      const target = appointments.find((appt) => appt.id === id);
      deleteAppointment(id);
      toast({
        title: "Agendamento removido",
        description: target
          ? `O atendimento de ${target.petName} às ${target.time} foi excluído.`
          : "O agendamento foi excluído da agenda.",
      });
    },
    [appointments, deleteAppointment, toast],
  );

  return (
    <div className="flex min-h-screen flex-col bg-slate-950 text-slate-100">
      <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col gap-6 px-4 py-6 sm:px-6 sm:py-8 lg:py-10">
        <DateSelector
          selectedDate={selectedDate}
          onChange={setSelectedDate}
          onCreate={handleOpenModal}
        />

        {/* Resumo do dia */}
        <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-900/60 px-4 py-3">
          <div className="flex items-center gap-2 text-sm text-slate-300">
            <span className="inline-flex h-2 w-2 rounded-full bg-violet-400" aria-hidden="true" />
            <span>
              <strong className="font-semibold text-slate-100">{totalForDay}</strong>{" "}
              {totalForDay === 1 ? "agendamento" : "agendamentos"} para esta data
            </span>
          </div>
          <span className="text-xs text-slate-500">
            Janela: 09h às 21h
          </span>
        </div>

        {/* Seções por turno */}
        {totalForDay === 0 ? (
          <div
            className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-slate-800 bg-slate-900/40 px-6 py-16 text-center"
            role="status"
          >
            <span
              className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-800 text-slate-400"
              aria-hidden="true"
            >
              <CalendarX2 className="h-7 w-7" />
            </span>
            <div className="flex flex-col gap-1">
              <h2 className="text-base font-semibold text-slate-200">
                Nenhum agendamento para esta data
              </h2>
              <p className="text-sm text-slate-400">
                Use o botão “Novo agendamento” para começar a preencher a agenda.
              </p>
            </div>
            <button
              type="button"
              onClick={handleOpenModal}
              className="mt-2 inline-flex h-10 items-center gap-2 rounded-lg bg-violet-600 px-4 text-sm font-medium text-white shadow-lg shadow-violet-900/40 transition-colors hover:bg-violet-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
            >
              Criar primeiro agendamento
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-8">
            {PERIODS.map((period) => (
              <PeriodSection
                key={period.key}
                period={period}
                appointments={grouped[period.key]}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}

        {/* Rodapé minimalista */}
        <footer className="mt-auto pt-6 text-center text-xs text-slate-600">
          <span>Mundo Pet · Sistema de agendamento · {new Date().getFullYear()}</span>
        </footer>
      </main>

      <ScheduleModal
        open={isModalOpen}
        defaultDate={selectedDate}
        onClose={handleCloseModal}
        onSubmit={handleSubmit}
        onSuccess={handleSuccess}
        onBusinessError={handleBusinessError}
      />
    </div>
  );
}
