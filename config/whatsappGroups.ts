export interface WhatsAppGroupConfig {
  id: string;
  name: string;
  inviteUrl: string;
  active: boolean;
}

/**
 * Centralized WhatsApp group configuration from the DirectDeal official Google Doc.
 *
 * `/join` distributes new browsers across active groups, persists the assigned
 * group ID in localStorage, and automatically reassigns if a saved group becomes inactive.
 */
export const whatsappGroups: WhatsAppGroupConfig[] = [
  {
    id: "dd-group-1",
    name: "DirectDeal Community Group 1",
    inviteUrl:
      process.env.NEXT_PUBLIC_WA_GROUP_1_URL ||
      "https://chat.whatsapp.com/L7sUFkiUWfc0tgbYF3bJb7",
    active: true,
  },
  {
    id: "dd-group-2",
    name: "DirectDeal Community Group 2",
    inviteUrl:
      process.env.NEXT_PUBLIC_WA_GROUP_2_URL ||
      "https://chat.whatsapp.com/CkQI0hDBHrCDDTGEKyhtdD",
    active: true,
  },
];

export const ASSIGNED_GROUP_STORAGE_KEY = "directdeal_assigned_group_id";
export const ROUND_ROBIN_COUNTER_KEY = "directdeal_group_rr_index";
