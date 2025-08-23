import React from 'react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { render, screen, waitFor } from '@testing-library/react';
import EmployeeDetails from '../components/EmployeeDetails';
import '@testing-library/jest-dom';
global.fetch = jest.fn();

describe('EmployeeDetails', () => {
  beforeEach(() => { global.fetch.mockReset(); });
  it('State_renders details for existing employee', async () => {
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ id: 2, name: 'Jane Smith', email: 'jane@example.com', department: 'Engineering', isManager: false, managerId: 1, leaveBalance: 15 })
    });
    render(
      <MemoryRouter initialEntries={["/employees/2"]}>
        <Routes>
          <Route path="/employees/:id" element={<EmployeeDetails />} />
        </Routes>
      </MemoryRouter>
    );
    expect(screen.getByText(/Loading employee/)).toBeInTheDocument();
    await screen.findByText(/Jane Smith/);
    expect(screen.getByText(/Jane Smith/)).toBeInTheDocument();
    expect(screen.getByText(/jane@example.com/)).toBeInTheDocument();
    expect(screen.getByText(/15/)).toBeInTheDocument();
  });
  it('ErrorHandling_shows error for non-existent employee', async () => {
    global.fetch.mockResolvedValueOnce({ ok: false });
    render(
      <MemoryRouter initialEntries={["/employees/99"]}>
        <Routes>
          <Route path="/employees/:id" element={<EmployeeDetails />} />
        </Routes>
      </MemoryRouter>
    );
    await screen.findByText(/Employee not found/);
  });
});
