import { Tenant } from "@/types/tenant";

export const tenants: Tenant[] = [
  {
    id: 1,
    tenantName: "ABC Pvt Ltd",
    username: "abcadmin",
    tenantDomain: "abc.com",
    providerName: "Google",
    assignedUser: "Rahul",
    tenantBuyDate: "2026-07-20",
    tenantExpiredDate: "2027-07-20",
    renewDate: "2027-07-18",
    isMailinTenant: true,
    isTenantCancelled: false,
    isTenantBurned: false,
  },
  {
    id: 2,
    tenantName: "XYZ Solutions",
    username: "xyzadmin",
    tenantDomain: "xyz.com",
    providerName: "Microsoft",
    assignedUser: "Amit",
    tenantBuyDate: "2026-05-10",
    tenantExpiredDate: "2027-05-10",
    renewDate: "2027-05-01",
    isMailinTenant: false,
    isTenantCancelled: false,
    isTenantBurned: true,
  },
];