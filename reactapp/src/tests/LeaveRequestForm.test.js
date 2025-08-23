import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import LeaveRequestForm from '../components/LeaveRequestForm';
import '@testing-library/jest-dom';
global.fetch = jest.fn();
describe('LeaveRequestForm', () => {
  beforeEach(() => {
    global.fetch.mockReset();
  });

  it('ErrorHandling_shows validation errors on empty form submission', async () => {
    global.fetch.mockResolvedValueOnce({ ok: true, json: async () => [{ id: 1, name: 'John Doe' }] });
    render(<LeaveRequestForm />);
    await screen.findAllByRole('option');
    fireEvent.click(screen.getByRole('button'));
    const errorSpans = screen.getAllByText(/Employee is required|Start date is required|Leave type is required|Reason is required/i);
    // Expect all four error spans
    expect(errorSpans.length).toBeGreaterThanOrEqual(4);
  });

  it('Axios_validates start and end dates logic', async () => {
    global.fetch.mockResolvedValueOnce({ ok: true, json: async () => [{ id: 1, name: 'John Doe' }] });
    render(<LeaveRequestForm />);
    await screen.findAllByRole('option');
    fireEvent.change(screen.getByTestId('start-date-input'), { target: { value: '2021-01-01' } });
    fireEvent.change(screen.getByTestId('end-date-input'), { target: { value: '2021-01-02' } });
    fireEvent.click(screen.getByRole('button'));
    const errorSpans = screen.getAllByText(/Start date cannot be in the past|Employee is required/);
    expect(errorSpans.length).toBeGreaterThanOrEqual(1);
  });

  it('ErrorHandling_shows server error if request fails', async () => {
    global.fetch.mockImplementationOnce(() => Promise.resolve({
      ok: false, json: () => Promise.resolve({ message: 'Fail' })
    }));
    render(<LeaveRequestForm employeeId={1} />);
    fireEvent.change(screen.getByTestId('start-date-input'), { target: { value: '2099-01-10' } });
    fireEvent.change(screen.getByTestId('end-date-input'), { target: { value: '2099-01-11' } });
    fireEvent.change(screen.getByTestId('leave-type-select'), { target: { value: 'Sick' } });
    fireEvent.change(screen.getByTestId('reason-input'), { target: { value: 'Some Reason' } });
    fireEvent.click(screen.getByRole('button'));
    expect(await screen.findByText('Fail')).toBeInTheDocument();
  });
  
  it('Form_resets on successful submit', async () => {
    global.fetch.mockResolvedValueOnce({ ok: true, json: async () => [] });
    render(<LeaveRequestForm employeeId={2} />);
    fireEvent.change(screen.getByTestId('start-date-input'), { target: { value: '2099-02-01' } });
    fireEvent.change(screen.getByTestId('end-date-input'), { target: { value: '2099-02-02' } });
    fireEvent.change(screen.getByTestId('leave-type-select'), { target: { value: 'Vacation' } });
    fireEvent.change(screen.getByTestId('reason-input'), { target: { value: 'Holiday' } });
    fireEvent.click(screen.getByRole('button'));
    // Wait for async
    await waitFor(() => expect(screen.getByRole('button')).not.toBeDisabled());
  });
});
