import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import LeaveApproval from '../components/LeaveApproval';
import '@testing-library/jest-dom';
global.fetch = jest.fn();

describe('LeaveApproval', () => {
  beforeEach(() => { global.fetch.mockReset(); });
  it('shows error if no manager id given', async () => {
    render(<LeaveApproval leaveId={101} />);
    fireEvent.click(screen.getByRole('button'));
    expect(await screen.findByText(/Manager ID required/i)).toBeInTheDocument();
  });
  it('Axios_calls API and shows success on approve', async () => {
    global.fetch.mockResolvedValueOnce({ ok: true, json: async () => ({ status: 'Approved' }) });
    render(<LeaveApproval leaveId={51} />);
    fireEvent.change(screen.getByLabelText(/Manager ID/i), { target: { value: '5' } });
    fireEvent.click(screen.getByRole('button'));
    await screen.findByText(/Leave request updated/);
    expect(global.fetch).toHaveBeenCalled();
    expect(screen.getByRole('button')).not.toBeDisabled();
  });
  it('ErrorHandling_shows error on API failure', async () => {
    global.fetch.mockResolvedValueOnce({ ok: false, json: async () => ({ message: 'Validation failed' }) });
    render(<LeaveApproval leaveId={77} />);
    fireEvent.change(screen.getByLabelText(/Manager ID/i), { target: { value: '7' } });
    fireEvent.change(screen.getByTestId('status-select'), { target: { value: 'Rejected' } });
    fireEvent.click(screen.getByRole('button'));
    await screen.findByText(/Validation failed/);
  });
});
