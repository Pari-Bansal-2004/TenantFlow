export interface Tenant {
  id: number;
  tenantName: string;
  username: string;
  tenantDomain?: string;
  providerName?: string;
  assignedUser?: string;
  tenantBuyDate?: string;
  tenantExpiredDate?: string;
  renewDate?: string;
  isMailinTenant: boolean;
  isTenantCancelled: boolean;
  isTenantBurned: boolean;
}