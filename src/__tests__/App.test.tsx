import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';
import { createMatchMedia } from '../setupTests';

const SESSION_KEY = 'journey-to-mars:preloader-seen';

describe('Journey to Mars app', () => {
  beforeEach(() => {
    window.sessionStorage.setItem(SESSION_KEY, 'true');
    window.matchMedia = vi.fn(createMatchMedia(false));
  });

  it('renders the full mission story', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: /Journey to Mars/i })).toBeInTheDocument();
    expect(screen.getByText(/Escape velocity starts/i)).toBeInTheDocument();
    expect(screen.getByText(/The longest part of the mission/i)).toBeInTheDocument();
    expect(screen.getByText(/Blue silence shifts into orange heat/i)).toBeInTheDocument();
    expect(screen.getByText(/Landing is only the opening scene/i)).toBeInTheDocument();
  });

  it('supports hotspot and perspective interactions', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /COMMS/i }));
    expect(screen.getByText(/high-gain antenna/i)).toBeInTheDocument();

    const earthView = screen.getByRole('button', { name: /Earth View/i });
    await user.click(earthView);
    expect(earthView).toHaveAttribute('aria-selected', 'true');
  });

  it('keeps interactive panels keyboard-friendly', async () => {
    const user = userEvent.setup();
    render(<App />);

    const earthView = screen.getByRole('button', { name: /Earth View/i });
    earthView.focus();
    await user.keyboard('{Enter}');
    expect(earthView).toHaveAttribute('aria-selected', 'true');

    const telemetryButton = screen.getByRole('button', { name: /Supersonic Chute/i });
    telemetryButton.focus();
    await user.keyboard('{Enter}');
    expect(telemetryButton).toHaveAttribute('aria-pressed', 'true');
  });

  it('renders reduced-motion friendly content states', () => {
    window.matchMedia = vi.fn(createMatchMedia(true));

    render(<App />);

    expect(screen.getByText('140M mi')).toBeInTheDocument();
    expect(screen.getByText('1 km')).toBeInTheDocument();
  });
});
