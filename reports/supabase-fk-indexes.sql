-- Applied to Supabase "Infinitum Corp" on 2026-11-08 as migration `index_foreign_keys`.
-- Covering indexes for the 22 foreign keys the performance advisor flagged.
-- Product repos (aether, cumulus, infinitum-revenue, veil-vpn) should copy their lines
-- into their own supabase/migrations so a fresh database matches. `if not exists` keeps it idempotent.
create index if not exists device_certificates_ca_key_id_idx on aether.device_certificates (ca_key_id);
create index if not exists device_certificates_device_id_idx on aether.device_certificates (device_id);
create index if not exists shares_tenant_id_idx on cumulus.shares (tenant_id);
create index if not exists api_keys_org_id_idx on infinitum_revenue.api_keys (org_id);
create index if not exists asset_licences_asset_id_idx on infinitum_revenue.asset_licences (asset_id);
create index if not exists asset_licences_buyer_org_id_idx on infinitum_revenue.asset_licences (buyer_org_id);
create index if not exists credit_ledger_org_id_idx on infinitum_revenue.credit_ledger (org_id);
create index if not exists data_assets_consent_id_idx on infinitum_revenue.data_assets (consent_id);
create index if not exists data_assets_contributor_org_id_idx on infinitum_revenue.data_assets (contributor_org_id);
create index if not exists earnings_ledger_org_id_idx on infinitum_revenue.earnings_ledger (org_id);
create index if not exists engagements_org_id_idx on infinitum_revenue.engagements (org_id);
create index if not exists licence_keys_org_id_idx on infinitum_revenue.licence_keys (org_id);
create index if not exists milestones_engagement_id_idx on infinitum_revenue.milestones (engagement_id);
create index if not exists mission_submissions_asset_id_idx on infinitum_revenue.mission_submissions (asset_id);
create index if not exists mission_submissions_contributor_org_id_idx on infinitum_revenue.mission_submissions (contributor_org_id);
create index if not exists missions_buyer_org_id_idx on infinitum_revenue.missions (buyer_org_id);
create index if not exists orders_org_id_idx on infinitum_revenue.orders (org_id);
create index if not exists payments_org_id_idx on infinitum_revenue.payments (org_id);
create index if not exists payouts_org_id_idx on infinitum_revenue.payouts (org_id);
create index if not exists referral_attributions_code_idx on infinitum_revenue.referral_attributions (code);
create index if not exists referral_codes_owner_org_id_idx on infinitum_revenue.referral_codes (owner_org_id);
create index if not exists wg_peers_sid_idx on veil_vpn.wg_peers (sid);
