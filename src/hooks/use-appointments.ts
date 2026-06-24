"use client";

import { useCallback, useState } from "react";
import type { Appointment, AppointmentResult } from "@/lib/types";
import { hasTimeConflict } from "@/lib/appointments";
import type { AppointmentFormValues } from "@/lib/types";

/**
 * Seed inicial demonstrando agendamentos já cadastrados em diferentes
 * turnos. Em produção isto viria de uma API; aqui é estático para que a
 * UI já renderize com conteúdo significativo.
 */
const SEED_APPOINTMENTS: Appointment[] = [
  {
    id: "seed-1",
    date: todaySafe(),
    time: "09:30",
    tutorName: "Marina Souza",
    petName: "Thor",
    phone: "(11) 98123-4567",
    serviceDescription: "Banho e tosa completa - porte grande.",
    createdAt: new Date().toISOString(),
  },
  {
    id: "seed-2",
    date: todaySafe(),
    time: "11:00",
    tutorName: "Carlos Henrique",
    petName: "Mel",
    phone: "(11) 97777-1234",
    serviceDescription: "Consulta veterinária de rotina e vacinação V8.",
    createdAt: new Date().toISOString(),
  },
  {
    id: "seed-3",
    date: todaySafe(),
    time: "14:00",
    tutorName: "Juliana Alves",
    petName: "Bob",
    phone: "(11) 99888-7777",
    serviceDescription: "Tosa higiênica e corte de unhas.",
    createdAt: new Date().toISOString(),
  },
  {
    id: "seed-4",
    date: todaySafe(),
    time: "16:30",
    tutorName: "Rafael Lima",
    petName: "Lola",
    phone: "(11) 96666-5555",
    serviceDescription: "Banho aromático com hidratação peluda.",
    createdAt: new Date().toISOString(),
  },
  {
    id: "seed-5",
    date: todaySafe(),
    time: "19:00",
    tutorName: "Fernanda Costa",
    petName: "Max",
    phone: "(11) 95555-4444",
    serviceDescription: "Hospedagem diurna com passeio inclusivo.",
    createdAt: new Date().toISOString(),
  },
];

/** Cria ISO de hoje de forma segura (fora do módulo top-level para evitar warnings SSR). */
function todaySafe(): string {
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, "0");
  const dd = String(today.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

/**
 * Hook central de estado da agenda.
 * Encapsula criação, remoção e verificação de conflitos para manter
 * o componente pai focado em renderização.
 */
export function useAppointments() {
  const [appointments, setAppointments] = useState<Appointment[]>(SEED_APPOINTMENTS);

  const createAppointment = useCallback(
    (values: AppointmentFormValues): AppointmentResult => {
      const conflict = hasTimeConflict(appointments, values.date, values.time);
      if (conflict) {
        return {
          ok: false,
          error: `Já existe um agendamento em ${values.time} para esta data. Escolha outro horário.`,
        };
      }

      const newAppointment: Appointment = {
        id:
          typeof crypto !== "undefined" && "randomUUID" in crypto
            ? crypto.randomUUID()
            : `appt-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        date: values.date,
        time: values.time,
        tutorName: values.tutorName.trim(),
        petName: values.petName.trim(),
        phone: values.phone.trim(),
        serviceDescription: values.serviceDescription.trim(),
        createdAt: new Date().toISOString(),
      };

      setAppointments((prev) => [...prev, newAppointment]);
      return { ok: true, appointment: newAppointment };
    },
    [appointments],
  );

  const deleteAppointment = useCallback((id: string) => {
    setAppointments((prev) => prev.filter((appt) => appt.id !== id));
  }, []);

  return {
    appointments,
    createAppointment,
    deleteAppointment,
  };
}
