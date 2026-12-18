-- Add the Send for production step between artwork approval and ready to ship.
-- Run this once in the Supabase SQL editor on a project that already has order-system.sql.

alter table public.order_workflow drop constraint if exists order_workflow_status_check;

alter table public.order_workflow
  add constraint order_workflow_status_check check (
    status in (
      'awaiting_images',
      'ready_for_artwork',
      'artwork_in_progress',
      'artwork_review',
      'revision_requested',
      'revision_in_progress',
      'in_production',
      'final_approval',
      'shipped',
      'delivered',
      'on_hold',
      'cancelled'
    )
  );

-- Keep already-approved orders that are waiting on a tracking link as Ready to ship.
-- New approvals move to in_production.

do $$
begin
  if to_regclass('public.email_templates') is null then
    return;
  end if;

  update public.email_templates
  set
    body = 'The approved picture for {{petName}} is locked. We are sending it for production to prepare the hard copy.

Open the menu on the Peternity site, choose Track order, and enter the phone number from your order.',
    updated_at = now()
  where event_type = 'artwork_approved'
    and (
      body = 'The approved picture for {{petName}} is locked. We are moving this order to shipment.

Open the menu on the Peternity site, choose Track order, and enter the phone number from your order.'
      or body = 'The approved picture for {{petName}} is locked. We are sending it to the frame maker to prepare the hard copy.

Open the menu on the Peternity site, choose Track order, and enter the phone number from your order.'
    );

  update public.email_templates
  set
    subject = 'Send for production: {{petName}}',
    heading = 'An approved order is sent for production',
    body = '{{petName}} (#{{orderShort}}) was approved and sent for production. Mark it ready to ship when the hard copy is prepared, or paste a tracking link when the parcel is on its way.

{{portalUrl}}',
    updated_at = now()
  where event_type = 'shipment_queued'
    and (
      (
        subject = 'Ready to ship: {{petName}}'
        and body = '{{petName}} (#{{orderShort}}) was approved and is waiting for a tracking link.

{{portalUrl}}'
      )
      or (
        subject = 'Frame maker: {{petName}}'
        and body = '{{petName}} (#{{orderShort}}) was approved and sent to the frame maker. Mark it ready to ship when the hard copy is prepared, or paste a tracking link when the parcel is on its way.

{{portalUrl}}'
      )
    );
end $$;

notify pgrst, 'reload schema';
