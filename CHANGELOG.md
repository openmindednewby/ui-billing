# Changelog

## 0.4.5

- Name and amount stand in the middle of a row that is taller than its text again, as before 0.4.4: `PeriodReceipt`, `AmountRow`, `BillPreview` and the narrow `ChargeList`. Amounts still move to their own line in a narrow card.

## 0.4.4

- An amount is never shortened: in a narrow card it moves to its own line in `ChargeList`, `BillPreview`, `PeriodReceipt` and `AmountRow`.
- `PeriodReceipt`: a graph with `isLoading` keeps the place of its bars free, and the card takes its own width before the first paint.
- `ChargeForm`: its two buttons stand below each other when the card is too narrow for both.

## 0.4.3

- `PeriodReceipt`: a period's graph stands under the line named by `graphAfterLine`; without it, after the last line as before.
- `PeriodReceipt` goes by its own width: name and count share a row only from 920 px, where a name of 60 characters and its count both fit on one line.

## 0.4.2

- `PeriodReceipt`: on a wide screen the name of a line takes half of the row, so a long name stays on one line where it fits; the counts still line up.

## 0.4.1

- `PaymentForm` shows the label of its amount above the field, like its other fields; before, only a screen reader had it.
- After a refused payment or credit the focus goes back to the button that sent it.

## 0.4.0

- `ChargeList`: extra charges as receipt rows, open ones first and finished ones below; a row with `details` opens in place. `ChargeStateBadge` shows planned, active, ended or invoiced.
- `ChargeForm` with `ChargeFields` (name with its length, amount, once or monthly, months) and `BillPreview`, the bill with the new line and the new total. `useFocusFirstError` gives a dialog the same focus.
- `CreditNoteForm` takes `byLine` (opt-in): credit everything or chosen lines, each with an amount. Without it nothing changes.
- `unclear` on `ChargeForm`, `CreditNoteForm` and `PaymentForm`: after a save without an answer the values are locked and only the same save again or the list is offered. A credit is sent again exactly as it was, whatever the invoice shows by then. The fields are also locked while a save runs.
- `PaymentForm` and `PriceEditor` do not save while the date on the screen is refused; before, they saved the date before it.
- Peers `@dloizides/ui-forms` >=1.97.0 (`MonthField`) and `@dloizides/ui-primitives` >=1.13.0 (`ExpandArrow`).

## 0.3.0

- `PeriodReceipt`: a charge over one or more periods, each with its lines, sum and optional graph, then the total. `DailyCountBars` takes `zeroLine`, `MoneyCell` takes `strong`.

## Unreleased

- HoldFacts, HoldPanel (hold, lift, postpone with a reason and a confirm), PaymentForm, CreditNoteForm, useHoldConfirm, useBusyAction, isPaymentDraftReady. Peer @dloizides/ui-forms >=1.93.0 (MoneyField).

## 0.1.0

- First release: `MoneyCell`, `InvoiceStatusBadge`, `AccountStateBadge`, `InvoiceTable`, `InvoiceDetail`, `PriceEditor`, `UsageReceipt` with `DailyCountBars`, `ChargeTimeline` with `TotalsStrip`, `ExportMenu`, and the `BillingFormatProvider` money seam.
