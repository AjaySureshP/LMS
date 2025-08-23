import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import EmployeeList from '../components/EmployeeList';
import '@testing-library/jest-dom';
global.fetch = jest.fn();

describe('EmployeeList', () => {
  const mockEmployees = [
    {
      id: 1,
      name: 'John Doe',
      email: 'john@example.com',
      department: 'Engineering',
      isManager: true,
      leaveBalance: 20
    },
    {
      id: 2,
      name: 'Jane Smith',
      email: 'jane@example.com',
      department: 'Engineering',
      isManager: false,
      leaveBalance: 15
    },
  ];

  beforeEach(() => {
    global.fetch.mockReset();
  });

  it('State_renders employees table after loading', async () => {
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => mockEmployees,
    });
    render(<EmployeeList />, { wrapper: MemoryRouter });
    expect(screen.getByText(/Loading employees/i)).toBeInTheDocument();
    await screen.findByTestId('employee-table');
    expect(screen.getByText('John Doe')).toBeInTheDocument();
    expect(screen.getByText('jane@example.com')).toBeInTheDocument();
  });

  it('ErrorHandling_shows error when fetch fails', async () => {
    global.fetch.mockRejectedValueOnce(new Error('API failure'));
    render(<EmployeeList />, { wrapper: MemoryRouter });
    await screen.findByText(/Failed to load employees/i);
  });
});
