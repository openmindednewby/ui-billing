export interface PaymentFormLabels {
  readonly paidOn: string;
  readonly paidOnHint: string;
  readonly amount: string;
  readonly amountHint: string;
  readonly reference: string;
  readonly referenceHint: string;
  readonly save: string;
  readonly saveHint: string;
}

export interface PaymentFormTestIDs {
  readonly form: string;
  readonly paidOn: string;
  readonly amount: string;
  readonly reference: string;
  readonly save: string;
}

export interface CreditNoteFormLabels {
  readonly reason: string;
  readonly reasonHint: string;
  readonly issue: string;
  readonly issueHint: string;
}

export interface CreditNoteFormTestIDs {
  readonly form: string;
  readonly reason: string;
  readonly issue: string;
}

export interface CreditLineLabels {
  readonly scope: string;
  readonly scopeHint: string;
  readonly all: string;
  readonly some: string;
  readonly lineHint: string;
  readonly amount: string;
  readonly amountHint: string;
  readonly amountMissing: string;
}
