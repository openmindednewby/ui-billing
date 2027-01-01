# @dloizides/ui-billing

Brand-agnostic React Native (RN-web) billing parts. Every label comes in as a prop; colours come from the host `UiProvider` theme (`@dloizides/ui-feedback`).

## Parts

| Part | Layer | Job |
|---|---|---|
| `MoneyCell` | atom | right-aligned amount, tabular figures, credit keeps its minus |
| `InvoiceStatusBadge`, `AccountStateBadge` | atom | one state-to-tone map over `StatusBadge` |
| `AmountRow`, `DailyCountBars`, `TotalsStrip`, `PriceRow`, `InvoiceHistory` | molecule | rows the organisms compose |
| `InvoiceTable` | organism | number, period, net, VAT, total, open, status; every row opens its invoice; optional leading column |
| `InvoiceDetail` | organism | invoice beside its history, two columns from 768 px |
| `PriceEditor` | organism | before and after receipt, effective day, preview slot |
| `UsageReceipt` | organism | charge as a receipt with a short graph under one line |
| `PeriodReceipt` | organism | charge over one or more periods: lines and sum per period, optional graph, total |
| `ChargeStateBadge` | atom | planned, active, ended or invoiced; planned is outlined |
| `ChargeFields`, `BillPreview` | molecule | the fields of a charge; a bill with one new line and the new total |
| `ChargeList` | organism | charges as receipt rows, open ones first; a row with `details` opens in place |
| `ChargeForm` | organism | fields beside the bill preview, below on a phone; focus on the name, then on the first wrong field |
| `CreditNoteForm` | organism | reason and issue; `byLine` adds everything or chosen lines with amounts |
| `ChargeTimeline` | organism | totals strip, then charges by day |
| `ExportMenu` | molecule | one button opening several export formats |

## Money

Amounts are decimal strings. No arithmetic happens in the package. Pass your formatter once:

```tsx
<BillingFormatProvider formatMoney={(amount, { currency, decimals }) => myFormat(amount, currency, decimals)}>
  <App />
</BillingFormatProvider>
```

Without a provider, `formatMoneyText` groups thousands and pads places from the string itself.
