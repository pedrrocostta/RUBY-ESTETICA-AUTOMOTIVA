import type { VehicleType } from "@/types";

export const vehicleTypes: VehicleType[] = [
  { id: "hatch", label: "Hatch" },
  { id: "sedan", label: "Sedan" },
  { id: "suv", label: "SUV" },
  { id: "pickup", label: "Picape" },
  { id: "moto", label: "Moto" },
  { id: "caminhao", label: "Caminhão" },
  { id: "outro", label: "Outro" },
];

import type { ContactPreference } from "@/types";

export const contactPreferences: ContactPreference[] = [
  { id: "whatsapp", label: "WhatsApp" },
  { id: "telefone", label: "Telefone" },
  { id: "email", label: "E-mail" },
];
