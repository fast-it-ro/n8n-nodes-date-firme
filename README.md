# n8n-nodes-date-firme

An [n8n](https://n8n.io/) community node that returns **Romanian company data by CUI** (fiscal code, also called CIF), from ANAF's public VAT-payer service, through the [MentorSync Date Firme API](https://mentorsync.ro/date-firme).

Use it to fill in customer records, check a company before invoicing, or refuse orders from companies that are inactive or deleted (radiată).

[Installation](#installation) · [Operations](#operations) · [Credentials](#credentials) · [Output](#output) · [Example](#example-workflow) · [Resources](#resources)

## Installation

Follow the [community nodes installation guide](https://docs.n8n.io/integrations/community-nodes/installation/) and install `n8n-nodes-date-firme`.

## Operations

**Company > Get**: looks up one company by CUI. The CUI can be written with or without the `RO` prefix, e.g. `14399840` or `RO14399840`.

The node can also be used as a tool by n8n AI agents.

## Credentials

The node needs a MentorSync API key (`ms_` followed by 40 hex characters). Get one free by e-mail at https://mentorsync.ro/date-firme#cheie: enter your address, open the link, copy the key. A key has 100 lookups a month.

In n8n, create a **Date Firme (MentorSync) API** credential and paste the key. The credential test checks the key without using up a lookup.

## Output

One item per lookup:

| Field | Meaning |
|---|---|
| `cui`, `vat_code` | CUI, and the VAT code (`RO` + CUI) for VAT payers |
| `name` | Company name |
| `trade_register` | Trade register number (Reg. Com.) |
| `caen`, `legal_form`, `registered_on` | CAEN code, legal form, registration date |
| `vat_payer`, `vat_on_collection`, `split_vat` | VAT status |
| `e_invoice_registered` | Registered in RO e-Factura |
| `inactive`, `inactive_since`, `deleted`, `deleted_on` | Fiscal inactivity and deletion |
| `address` | `street`, `number`, `details`, `city`, `county`, `county_code`, `postcode` |
| `source`, `fetched_at`, `stale` | Data comes from ANAF, cached at most a day; `stale: true` when ANAF is down and the last saved copy is returned |

Errors come back as HTTP status codes: 400 for a CUI whose control digit is wrong, 404 when ANAF has no such company, 429 when the key's monthly limit is used up. Turn on **Settings > On Error > Continue** to handle them in the workflow.

## Example workflow

WooCommerce order (or a form) → **Date Firme: Get** with `{{ $json.billing.company_cui }}` → **IF** `{{ $json.deleted || $json.inactive }}` → stop, otherwise create the invoice with the returned name, Reg. Com. and address.

## Compatibility

Built with `@n8n/node-cli` 1.7 and tested with n8n 3.6. No runtime dependencies.

## Resources

- [Date Firme API and demo](https://mentorsync.ro/date-firme)
- [n8n community nodes documentation](https://docs.n8n.io/integrations/#community-nodes)
- Same data as an MCP server for AI assistants: `https://api.mentorsync.ro/mcp` (`ro.mentorsync/date-firme` in the MCP Registry)
