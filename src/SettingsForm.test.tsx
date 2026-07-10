import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import SettingsForm from './SettingsForm';
import { describe, it, expect, vi } from 'vitest';
import React from 'react';

// Mock window.alert
vi.stubGlobal('alert', vi.fn());

describe('SettingsForm', () => {
  it('renders the form correctly', () => {
    render(<SettingsForm />);
    expect(screen.getByLabelText(/Username/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Receive Notifications/i)).toBeInTheDocument();
  });

  it('shows validation errors for invalid input', async () => {
    render(<SettingsForm />);
    
    // Submit empty form
    fireEvent.click(screen.getByRole('button', { name: /Save Settings/i }));
    
    await waitFor(() => {
      expect(screen.getByText(/Username must be at least 3 characters/i)).toBeInTheDocument();
      expect(screen.getByText(/Invalid email address/i)).toBeInTheDocument();
    });
  });

  it('submits successfully with valid data', async () => {
    render(<SettingsForm />);
    
    fireEvent.change(screen.getByLabelText(/Username/i), { target: { value: 'johndoe' } });
    fireEvent.change(screen.getByLabelText(/Email/i), { target: { value: 'john@example.com' } });
    
    fireEvent.click(screen.getByRole('button', { name: /Save Settings/i }));
    
    // Check loading state
    expect(screen.getByRole('button', { name: /Saving.../i })).toBeDisabled();
    
    await waitFor(() => {
      expect(window.alert).toHaveBeenCalledWith('Settings saved successfully!');
    }, { timeout: 2000 });
  });
});
