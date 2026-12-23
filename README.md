# Store Manager — offline POS, stock and reports

A complete shop system that runs in the browser: cashier with barcode, stock, supplier
purchases, returns, customer accounts and profit reports. Arabic, right-to-left, built for a
phone or a tablet behind the counter. No server, no database, no internet after the first load.

**[Live demo](https://mrsedik.github.io/store-manager-demo/)** — opens with a sample shop already filled in.
Demo login: `admin` / `demo1234`.

![Cashier screen](screenshots/01-items.png)

## The problem it solves

A small shop usually runs on paper: a notebook for sales, memory for stock, a calculator at the
end of the month. Shop software normally needs a Windows machine, a monthly subscription, or a
trained operator. This one needs none of that: open the link, create the owner account, start
selling. Data is stored in the browser on that device, so there is no hosting bill to pay and
nothing to configure.

## What is in this demo

| Screen | What it does |
| --- | --- |
| **بيع / Sell** | Barcode scan with the phone camera or a typed code, search by name, quantity, discount, live total, cash or credit sale, 80 mm receipt preview |
| **الأصناف / Items** | Add and edit items: barcode, unit, purchase price, sale price, low-stock threshold, expiry date |
| **المخزون / Stock** | Stock value at cost and at sale price, alerts for out of stock, running low, expiring and expired, CSV stocktake |
| **المشتريات / Purchases** | Supplier invoices, quantities added to stock automatically, supplier balances and payments |
| **المرتجعات / Returns** | Sales return back to stock, purchase return back to the supplier, both linked to the original invoice |
| **العملاء / Customers** | Purchase, return and payment history, simple credit (who owes what) |
| **التقارير / Reports** | Any date range: net sales, cost of goods, profit, margin, invoice count, top items, CSV export |
| **المستخدمون / Users** | Manager, accountant and cashier roles with per-permission control, plus a movement log |

![Reports](screenshots/03-reports.png)

## How it is built

- Plain HTML, CSS and JavaScript. No framework, no build step, no backend.
- IndexedDB for storage, a service worker for offline, a web app manifest for "add to home screen".
- Camera scanning uses the browser's own `BarcodeDetector`; nothing is sent anywhere.
- The whole app is static files, so it can be hosted on GitHub Pages, on any static host, or on
  the shop's own machine on the local network.

## This is a demo build

- The data you see is generated in your own browser the first time you open it. It is not real
  data, and no part of this repository connects to a server, an API or a database.
- "ابدأ من جديد" (start over) on the demo bar clears the browser data and re-seeds the sample shop.
- The paid build ships the same application plus a licence layer: a time-limited trial that ends
  on an activation screen, with a code issued per device.

## Try it

1. Open the [live demo](https://mrsedik.github.io/store-manager-demo/).
2. Log in with `admin` / `demo1234`.
3. Add something to the cart from بيع, then look at التقارير and المخزون.

To run it locally, serve the folder with any static server (`python3 -m http.server`) and open it
on `http://localhost:8000`. Opening `index.html` straight from disk will not work: the app needs
an HTTP(S) origin for its storage and for the password hashing API.

## Pricing

| Package | Price | What is included |
| --- | --- | --- |
| Basic | 6,000 EGP | One register: cashier with barcode, items, stock and the daily report |
| Complete | 12,000 EGP | Purchases and suppliers, returns, customer credit, staff permissions, profit reports and CSV export |
| Multi-branch | 20,000 EGP | Several branches with transfers, per-branch reports and priority support |

Installation and a handover session are included. The clean source template is sold separately for
$19 ($49 with setup help).


## Licence

Published as a portfolio demo. The application source of the commercial build is not included
here and this repository is not licensed for resale or redistribution.

Contact: [Mohamed Sedik](https://www.linkedin.com/in/mohamed-sedik-68984b297/)
