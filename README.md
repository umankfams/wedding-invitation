# Firebase Studio

This is a NextJS starter in Firebase Studio.

To get started, take a look at src/app/page.tsx.

## Current Routes

### Public Pages
- `/`: Landing page for visitors.
- `/[slug]`: Public wedding invitation page (e.g., `/nuna-rafi`).

### User Dashboard (role: user)
- `/home`: Main dashboard for logged-in users.
- `/upgrade`: Page to upgrade subscription packages.
- `/settings`: Main settings dashboard.
  - `/settings/profile`: User profile management.
  - `/settings/mempelai`: Couple's information.
  - `/settings/lokasi-waktu`: Event location and time.
  - `/settings/desain`: Invitation design selection.
  - `/settings/judul`: Section titles customization.
  - `/settings/musik`: Background music selection.
  - `/settings/prokes`: Health protocol information.
  - `/settings/quotes`: Wedding quotes.
  - `/settings/live-streaming`: Live streaming setup.
  - `/settings/invitation-popup`: Invitation popup customization.
  - `/settings/amplop-digital`: Digital gift setup.
  - `/settings/thumbnail-whatsapp`: WhatsApp share thumbnail.

### Admin Panel (role: admin)
- `/admin`: Main admin dashboard.
- `/admin/users`: User management.
- `/admin/templates`: Invitation template management.
- `/admin/payments`: Payment approval management.
