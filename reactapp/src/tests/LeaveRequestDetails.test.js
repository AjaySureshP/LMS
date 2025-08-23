import React from 'react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { render, screen, waitFor } from '@testing-library/react';
import LeaveRequestDetails from '../components/LeaveRequestDetails';
import '@testing-library/jest-dom';
global.fetch = jest.fn();

describe('LeaveRequestDetails', () => {
  beforeEach(() => { global.fetch.mockReset(); });
  it('State_renders leave request details', async () => {
    global.fetch.mockResolvedValueOnce({ ok: true, json: async () => ({
      id: 5, employeeId: 2, startDate: '2099-01-01', endDate: '2099-01-03', leaveType: 'Vacation', reason: 'Fun', status: 'Pending', appliedDate: '2098-12-13'
    }) });
    render(
      <MemoryRouter initialEntries={["/leaves/5"]}>
        <Routes>
          <Route path="/leaves/:id" element={<LeaveRequestDetails />} />
        </Routes>
      </MemoryRouter>
    );
    await screen.findByText(/Leave Request Details/i);
    expect(screen.getByText(/2099-01-01/)).toBeInTheDocument();
    expect(screen.getByText(/Vacation/)).toBeInTheDocument();
    expect(screen.getByText(/Pending/)).toBeInTheDocument();
  });
  it('ErrorHandling_shows error on not found', async () => {
    global.fetch.mockResolvedValueOnce({ok: false});
    render(
      <MemoryRouter initialEntries={["/leaves/404"]}>
        <Routes>
          <Route path="/leaves/:id" element={<LeaveRequestDetails />} />
        </Routes>
      </MemoryRouter>
    );
    await screen.findByText(/Leave request not found/i);
  });
});
