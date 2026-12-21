# Nawader Al-Kahraman

A Django marketplace and sales ledger for misbah. The project includes seller inventory, buyer and seller accounts, owner operations, fee accounting, transaction receipts, WhatsApp Cloud API notices, and an owner-only XBRL export.

## Local run

```sh
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

Use `/admin/` to manage users and set an operator's profile role to `owner`; a superuser automatically receives owner access. Buyers and sellers can self-register at `/signup/`. Buyer registration is optional at sale time: the seller or owner enters the buyer's name, civil ID, phone number, and service. If that phone matches a registered buyer, the transaction is also associated with their account; otherwise the buyer receives a signed, time-limited receipt link by WhatsApp. The sale operation is atomic and prevents an already sold item being sold again.

## Production deployment

Deploy the included Dockerfile on a platform that supports Docker. Configure all values in `.env.example` (use a strong generated `DJANGO_SECRET_KEY`, PostgreSQL `DATABASE_URL`, host names, and HTTPS origins). Set `DJANGO_DEBUG=false`. The container runs migrations, collects static assets at build time, and starts Gunicorn. Create the first owner with `python manage.py createsuperuser`; then use Django admin to set the profile role if needed. Ensure database backups, TLS termination, log retention, and a durable database are configured by the hosting platform.

## Integrations and operational notes

- WhatsApp delivery uses the Meta WhatsApp Cloud API. Configure a production access token and phone-number ID. Recipients must have phone numbers in international format and messaging must comply with WhatsApp's current opt-in and template rules. This prototype sends a text notification and logs the result; it does not attach a PDF receipt.
- The XBRL download emits transaction facts against the included Nawader extension taxonomy. Its example namespace and entity scheme are placeholders: assign a permanent organization namespace and have the taxonomy reviewed against the intended accounting/reporting framework before external regulatory filing.
- The bilingual interface has English and Arabic language selection with right-to-left layout. User-submitted content remains in its original language.
- The written specification does not define bidding, payment processing, refunds, identity verification, or delivery-provider APIs. The current transaction is an operator-recorded sale; payment and shipping are arranged outside the application.
- Civil IDs and contact details are sensitive personal data. Configure least-privilege admin access, encrypted HTTPS and database volumes, privacy retention controls, and backups appropriate to your jurisdiction.

The example domain in `market/static/market/nawader-2026.xsd` must be replaced before publishing the taxonomy for external use.


## GitHub Pages preview

The repository now includes an interactive static demo at [https://abeer-alsafran-ku.github.io/nawader.github.io/](https://abeer-alsafran-ku.github.io/nawader.github.io/). The preview switches between buyer, seller, and owner views, supports English and Arabic, and simulates listings, fee calculation, sales, and receipts. It does not connect to Django, persist sales to a server, or send WhatsApp messages. Do not enter real civil IDs or phone numbers in this public preview.

To publish it, open **Settings → Pages** and choose **GitHub Actions** as the source. The workflow in `.github/workflows/pages.yml` then deploys on pushes to `main`.