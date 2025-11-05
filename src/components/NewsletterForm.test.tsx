import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { NewsletterForm } from './NewsletterForm';
import { describe, it, expect, vi } from 'vitest';
import { toast } from 'sonner';

vi.mock('sonner', () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn(),
  },
}));

describe('NewsletterForm', () => {
  it('renders the form', () => {
    render(<NewsletterForm />);
    expect(screen.getByPlaceholderText('votre@email.fr')).toBeInTheDocument();
  });

  it('shows an error message when submitting an invalid email', async () => {
    const { container } = render(<NewsletterForm />);
    const form = container.querySelector('form')!;
    form.noValidate = true;
    const input = screen.getByPlaceholderText('votre@email.fr');
    await userEvent.type(input, 'invalid-email');
    const button = screen.getByRole('button');
    await userEvent.click(button);
    expect(toast.error).toHaveBeenCalledWith('Veuillez saisir une adresse e-mail valide.');
  });
});
