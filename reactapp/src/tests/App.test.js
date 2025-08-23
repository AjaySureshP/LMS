import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from '../App';
import '@testing-library/jest-dom';

describe('Routing Integration', () => {
  const renderWithRouter = (ui, { route = '/' } = {}) => {
    window.history.pushState({}, 'Test page', route);
    return render(
      <MemoryRouter initialEntries={[route]}>
        {ui}
      </MemoryRouter>
    );
  };

  it('State_renders Home page at root', () => {
    renderWithRouter(<App />, { route: '/' });
    expect(screen.getByText(/Leave Management System/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /employees/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /leave requests/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /apply for leave/i })).toBeInTheDocument();
  });

  it('State_renders Employees page at /employees', () => {
    renderWithRouter(<App />, { route: '/employees' });
    // h2 'Employees' present
    const headings = screen.getAllByRole('heading', { name: /Employees/i });
    expect(headings && headings.length > 0).toBeTruthy();
  });

  it('State_renders Leave Requests page at /leaves', () => {
    renderWithRouter(<App />, { route: '/leaves' });
    const headings = screen.getAllByRole('heading', { name: /Leave Requests/i });
    expect(headings && headings.length > 0).toBeTruthy();
  });

  it('State_renders Apply Leave page at /apply-leave', () => {
    renderWithRouter(<App />, { route: '/apply-leave' });
    const headings = screen.getAllByRole('heading', { name: /Apply for Leave/i });
    expect(headings && headings.length > 0).toBeTruthy();
  });
});
