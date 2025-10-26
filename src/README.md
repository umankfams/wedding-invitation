# Firebase Studio

This is a NextJS starter in Firebase Studio.

To get started, take a look at src/app/page.tsx.

## Current Routes

### Public Pages
- `/`: Landing page for visitors.
- `/[slug]`: Public wedding invitation page (e.g., `/nuna-rafi`).

### User Dashboard (role: user)
- `/user/home`: List of all wedding invitations for the logged-in user.
- `/user/invitations/[invitationId]/settings`: Main settings dashboard for a specific invitation.
  - `/user/invitations/[invitationId]/settings/profile`: User profile management.
  - `/user/invitations/[invitationId]/settings/mempelai`: Couple's information.
  - `/user/invitations/[invitationId]/settings/lokasi-waktu`: Event location and time.
  - `/user/invitations/[invitationId]/settings/desain`: Invitation design selection.
  - `/user/invitations/[invitationId]/settings/judul`: Section titles customization.
  - `/user/invitations/[invitationId]/settings/musik`: Background music selection.
  - `/user/invitations/[invitationId]/settings/prokes`: Health protocol information.
  - `/user/invitations/[invitationId]/settings/quotes`: Wedding quotes.
  - `/user/invitations/[invitationId]/settings/live-streaming`: Live streaming setup.
  - `/user/invitations/[invitationId]/settings/invitation-popup`: Invitation popup customization.
  - `/user/invitations/[invitationId]/settings/amplop-digital`: Digital gift setup.
  - `/user/invitations/[invitationId]/settings/thumbnail-whatsapp`: WhatsApp share thumbnail.
- `/user/gifts`: Page to view and manage digital gifts received.
- `/user/upgrade`: Page to upgrade subscription packages.


### Admin Panel (role: admin)
- `/admin`: Main admin dashboard.
- `/admin/users`: User management.
- `/admin/templates`: Invitation template management.
- `/admin/payments`: Payment approval management.
