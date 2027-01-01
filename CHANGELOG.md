# Changelog

## 0.3.0

- `PeriodReceipt`: a charge over one or more periods, each with its lines, sum and optional graph, then the total. `DailyCountBars` takes `zeroLine`, `MoneyCell` takes `strong`.

## Unreleased

- HoldFacts, HoldPanel (hold, lift, postpone with a reason and a confirm), PaymentForm, CreditNoteForm, useHoldConfirm, useBusyAction, isPaymentDraftReady. Peer @dloizides/ui-forms >=1.93.0 (MoneyField).

## 0.1.0

- First release: `MoneyCell`, `InvoiceStatusBadge`, `AccountStateBadge`, `InvoiceTable`, `InvoiceDetail`, `PriceEditor`, `UsageReceipt` with `DailyCountBars`, `ChargeTimeline` with `TotalsStrip`, `ExportMenu`, and the `BillingFormatProvider` money seam.
