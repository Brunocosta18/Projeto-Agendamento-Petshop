import { z } from "zod";

/**
 * Schema Zod que valida o formulário de novo agendamento.
 * As mensagens estão em pt-BR para alinhar com o público do Mundo Pet.
 */

/** Regex simples para telefone brasileiro: aceita (11) 98888-7777, 11988887777, etc. */
const PHONE_REGEX = /^\(?\d{2}\)?\s?9?\d{4}-?\d{4}$/;

/** HH:mm em 24h, com 0 à esquerda na hora. */
const TIME_REGEX = /^([01]\d|2[0-3]):([0-5]\d)$/;

/** YYYY-MM-DD (compatível com input[type="date"]). */
const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

export const appointmentSchema = z.object({
  tutorName: z
    .string()
    .trim()
    .min(3, "Informe o nome completo do tutor (mínimo 3 caracteres).")
    .max(80, "O nome do tutor deve ter no máximo 80 caracteres."),
  petName: z
    .string()
    .trim()
    .min(2, "Informe o nome do pet (mínimo 2 caracteres).")
    .max(60, "O nome do pet deve ter no máximo 60 caracteres."),
  phone: z
    .string()
    .trim()
    .min(10, "Informe um telefone válido com DDD.")
    .max(20, "Telefone muito longo.")
    .regex(PHONE_REGEX, "Formato esperado: (11) 98888-7777 ou 11988887777."),
  serviceDescription: z
    .string()
    .trim()
    .min(5, "Descreva o serviço (mínimo 5 caracteres).")
    .max(280, "A descrição deve ter no máximo 280 caracteres."),
  date: z
    .string()
    .min(1, "Selecione uma data.")
    .regex(DATE_REGEX, "Data inválida."),
  time: z
    .string()
    .min(1, "Selecione um horário.")
    .regex(TIME_REGEX, "Horário inválido (formato HH:mm).")
    .refine(
      (time) => {
        const [h, m] = time.split(":").map(Number);
        const minutes = h * 60 + m;
        // Janela de atendimento: 09:00 até 21:00 (inclusivo).
        return minutes >= 9 * 60 && minutes <= 21 * 60;
      },
      "Atendimentos apenas entre 09h e 21h.",
    ),
});

export type AppointmentSchemaInput = z.input<typeof appointmentSchema>;
export type AppointmentSchemaOutput = z.output<typeof appointmentSchema>;
