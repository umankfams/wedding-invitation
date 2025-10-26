
# Firebase Studio

This is a NextJS starter in Firebase Studio.

To get started, take a look at src/app/page.tsx.

## Current Routes

### Public Pages
- `/`: Landing page for visitors.
- `/[slug]`: Public wedding invitation page (e.g., `/nuna-rafi`).

### User Dashboard
- `/user/home`: Main dashboard for logged-in users.
- `/user/upgrade`: Page to upgrade subscription packages.
- `/user/settings`: Main settings dashboard.
  - `/user/settings/profile`: User profile management.
  - `/user/settings/mempelai`: Couple's information.
  - `/user/settings/lokasi-waktu`: Event location and time.
  - `/user/settings/desain`: Invitation design selection.
  - `/user/settings/judul`: Section titles customization.
  - `/user/settings/musik`: Background music selection.
  - `/user/settings/prokes`: Health protocol information.
  - `/user/settings/quotes`: Wedding quotes.
  - `/user/settings/live-streaming`: Live streaming setup.
  - `/user/settings/invitation-popup`: Invitation popup customization.
  - `/user/settings/amplop-digital`: Digital gift setup.
  - `/user/settings/thumbnail-whatsapp`: WhatsApp share thumbnail.

### Admin Panel
- `/admin`: Main admin dashboard.
- `/admin/users`: User management.
- `/admin/templates`: Invitation template management.
- `/admin/payments`: Payment approval management.
