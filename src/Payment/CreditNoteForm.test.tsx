import { act, fireEvent, render, screen } from '@testing-library/react';

import type { UnclearSave } from '../UnclearSave/UnclearSaveActions';
import { CreditNoteForm, type CreditNoteLinesInput } from './CreditNoteForm';

const LABELS = { reason: 'Reason', reasonHint: 'Why', issue: 'Issue', issueHint: 'Issues it' };
const BY_LINE: CreditNoteLinesInput = {
  labels: { scope: 'What', scopeHint: 'All or some', all: 'Everything', some: 'Some lines', lineHint: 'Chooses it', amount: 'Credit', amountHint: 'How much', amountMissing: 'Enter an amount' },
  lines: [
    { key: '0', label: 'Fee', detail: 'Invoiced 2,000.00', most: '2000.00', tooMuch: 'At most 2,000.00' },
    { key: '3', label: 'Setup work', detail: 'Invoiced 300.00', most: '300.00', tooMuch: 'At most 300.00' },
  ],
  summary: (amounts) => (amounts === undefined ? 'all' : Object.values(amounts).join('+')),
};
const SAME = ['Not delivered', { 3: '100.00' }];
const UNCLEAR = { check: 'Check again', checkHint: 'Sends it again', list: 'Show the list', listHint: 'Opens it' };
const ISSUE = 'credit-note-issue';
const LINE = 'credit-note-form-line-3';
const onIssue = jest.fn(async () => Promise.resolve());

function open(byLine?: CreditNoteLinesInput): void {
  render(<CreditNoteForm byLine={byLine} labels={LABELS} onIssue={onIssue} />);
  fireEvent.change(screen.getByTestId('credit-note-reason'), { target: { value: 'Not delivered' } });
}

function chooseSomeLines(): void {
  open(BY_LINE);
  fireEvent.click(screen.getByText('Some lines'));
}

const press = async (): Promise<void> => act(async () => void fireEvent.click(screen.getByTestId(ISSUE)));

describe('CreditNoteForm', () => {
  beforeEach(() => jest.clearAllMocks());

  it.each([['without lines', undefined], ['with everything chosen', BY_LINE]])('%s, issues with the reason only', async (_what, byLine) => {
    open(byLine);

    await press();

    expect(onIssue.mock.calls).toEqual([['Not delivered']]);
  });

  it('with a line chosen, starts at its full amount and issues the amount typed', async () => {
    chooseSomeLines();
    fireEvent.click(screen.getByTestId(LINE));
    const first = (screen.getByTestId(`${LINE}-amount`) as HTMLInputElement).value;
    fireEvent.change(screen.getByTestId(`${LINE}-amount`), { target: { value: '100.00' } });

    await press();

    expect(first).toBe('300.00');
    expect(onIssue.mock.calls).toEqual([['Not delivered', { 3: '100.00' }]]);
  });

  it('with more than was invoiced, says the limit and does not issue', async () => {
    chooseSomeLines();
    fireEvent.click(screen.getByTestId(LINE));
    fireEvent.change(screen.getByTestId(`${LINE}-amount`), { target: { value: '300.01' } });

    await press();

    expect(screen.queryAllByText('At most 300.00')).toHaveLength(1);
    expect(screen.queryByTestId('credit-note-form-summary')).toBeNull();
    expect(onIssue).not.toHaveBeenCalled();
  });

  it('with the amount emptied, asks for an amount', async () => {
    chooseSomeLines();
    fireEvent.click(screen.getByTestId(LINE));
    fireEvent.change(screen.getByTestId(`${LINE}-amount`), { target: { value: '' } });

    await press();

    expect(screen.queryAllByText('Enter an amount')).toHaveLength(1);
    expect(onIssue).not.toHaveBeenCalled();
  });

  it('when a chosen line is not offered any more, issues only the lines on the screen', async () => {
    const both = { ...BY_LINE, initialAmounts: { 0: '50.00', 3: '100.00' } };
    const { rerender } = render(<CreditNoteForm byLine={both} labels={LABELS} onIssue={onIssue} />);
    fireEvent.change(screen.getByTestId('credit-note-reason'), { target: { value: 'Not delivered' } });
    rerender(<CreditNoteForm byLine={{ ...both, lines: [BY_LINE.lines[1]] }} labels={LABELS} onIssue={onIssue} />);

    await press();

    expect(onIssue.mock.calls).toEqual([['Not delivered', { 3: '100.00' }]]);
  });

  it('after a try without an answer, locks the values and only sends the same again or shows the list', async () => {
    const onShowList = jest.fn();
    const form = (unclear?: UnclearSave): React.ReactElement => <CreditNoteForm byLine={{ ...BY_LINE, initialAmounts: { 3: '100.00' } }} labels={LABELS} unclear={unclear} onIssue={onIssue} />;
    const { rerender } = render(form());
    fireEvent.change(screen.getByTestId('credit-note-reason'), { target: { value: 'Not delivered' } });
    await press();
    rerender(form({ labels: UNCLEAR, onShowList }));

    await act(async () => void fireEvent.click(screen.getByTestId('credit-note-form-check')));
    fireEvent.click(screen.getByTestId('credit-note-form-list'));

    expect(onIssue.mock.calls).toEqual([SAME, SAME]);
    expect(onShowList).toHaveBeenCalledTimes(1);
    expect(screen.queryByTestId(ISSUE)).toBeNull();
    expect(screen.getByTestId('credit-note-reason')).toHaveAttribute('readonly');
    expect(screen.getByTestId(`${LINE}-amount`)).toHaveAttribute('readonly');
  });

  it('with no line chosen, or the only one taken out again, does not issue', async () => {
    chooseSomeLines();

    await press();
    fireEvent.click(screen.getByTestId(LINE));
    fireEvent.click(screen.getByTestId(LINE));
    await press();

    expect(onIssue).not.toHaveBeenCalled();
  });

  it.each([
    ['one line is gone', [BY_LINE.lines[0]]],
    ['less is left of a line', [BY_LINE.lines[0], { ...BY_LINE.lines[1], most: '0.50' }]],
    ['nothing is left', undefined],
  ])('when the answer is lost and the invoice reloads so that %s, shows and sends exactly what was sent', async (_what, lines) => {
    const chosen = { 0: '50.00', 3: '300.00' };
    const byLine = { ...BY_LINE, initialAmounts: chosen };
    const { rerender } = render(<CreditNoteForm byLine={byLine} labels={LABELS} onIssue={onIssue} />);
    fireEvent.change(screen.getByTestId('credit-note-reason'), { target: { value: 'Not delivered' } });
    await press();
    rerender(<CreditNoteForm byLine={lines === undefined ? undefined : { ...byLine, lines, summary: () => 'another sum' }} labels={LABELS} unclear={{ labels: UNCLEAR, onShowList: jest.fn() }} onIssue={onIssue} />);

    await act(async () => void fireEvent.click(screen.getByTestId('credit-note-form-check')));

    expect(onIssue.mock.calls).toEqual([['Not delivered', chosen], ['Not delivered', chosen]]);
    expect(screen.getByTestId(`${LINE}-amount`)).toHaveValue('300.00');
    expect(screen.getByTestId('credit-note-form-summary')).toHaveTextContent('50.00+300.00');
  });

  it('with a change and Enter while the credit is on its way, still repeats exactly what was sent', async () => {
    let fail = (): void => undefined;
    onIssue.mockImplementationOnce(async () => new Promise<void>((resolve) => { fail = resolve; }));
    const byLine = { ...BY_LINE, initialAmounts: { 3: '100.00' } };
    const form = (unclear?: UnclearSave): React.ReactElement => <CreditNoteForm byLine={byLine} labels={LABELS} unclear={unclear} onIssue={onIssue} />;
    const { rerender } = render(form());
    fireEvent.change(screen.getByTestId('credit-note-reason'), { target: { value: 'Not delivered' } });
    await press();
    const isLocked = ['credit-note-reason', `${LINE}-amount`].map((testID) => screen.getByTestId(testID).hasAttribute('readonly'));
    fireEvent.change(screen.getByTestId(`${LINE}-amount`), { target: { value: '200.00' } });
    fireEvent.keyDown(screen.getByTestId('credit-note-reason'), { key: 'Enter' });
    await act(async () => fail());
    rerender(form({ labels: UNCLEAR, onShowList: jest.fn() }));

    await act(async () => void fireEvent.click(screen.getByTestId('credit-note-form-check')));

    expect(isLocked).toEqual([true, true]);
    expect(onIssue.mock.calls).toEqual([SAME, SAME]);
  });

  it('when a credit is refused, moves back to the issue button', async () => {
    let refuse = (): void => undefined;
    onIssue.mockImplementationOnce(async () => new Promise<void>((resolve) => { refuse = resolve; }));
    open();
    await press();

    await act(async () => refuse());

    expect(screen.getByTestId(ISSUE)).toHaveFocus();
  });
});
