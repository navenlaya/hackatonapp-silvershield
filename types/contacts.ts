export interface TrustedContact {
  id: string;
  name: string;
  relationship: string;
  email?: string;
  phone?: string;
  isDefault?: boolean;
}
