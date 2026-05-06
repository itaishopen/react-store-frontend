import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import axios from 'axios';
import { MemoryRouter } from 'react-router';
import { PaymentSummary } from './PaymentSummary';
import { mockPaymentSummary } from '../test/fixtures';

vi.mock('axios', () => ({
    default: { get: vi.fn(), post: vi.fn(), put: vi.fn(), delete: vi.fn() },
}));

const loadCart = vi.fn().mockResolvedValue(undefined);

function renderPayment(summary = mockPaymentSummary) {
    return render(
        <MemoryRouter>
            <PaymentSummary paymentSummary={summary} loadCart={loadCart} />
        </MemoryRouter>
    );
}

beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(axios.post).mockResolvedValue({ data: {} });
});

describe('PaymentSummary', () => {
    it('always renders the "Payment Summary" title', () => {
        renderPayment();
        expect(screen.getByText('Payment Summary')).toBeInTheDocument();
    });

    it('does not render the order button when paymentSummary is null', () => {
        render(
            <MemoryRouter>
                <PaymentSummary paymentSummary={null} loadCart={loadCart} />
            </MemoryRouter>
        );
        expect(screen.queryByText(/place your order/i)).not.toBeInTheDocument();
    });

    it('renders all payment rows when summary is provided', () => {
        renderPayment();
        expect(screen.getByText(/items \(3\)/i)).toBeInTheDocument();
        expect(screen.getByText(/shipping/i)).toBeInTheDocument();
        expect(screen.getByText(/before tax/i)).toBeInTheDocument();
        expect(screen.getByText(/estimated tax/i)).toBeInTheDocument();
        expect(screen.getByText(/order total/i)).toBeInTheDocument();
    });

    it('renders formatted money amounts', () => {
        renderPayment();
        // 182979 / 1000 = $182.98 (toFixed rounds 182.979 → 182.98)
        expect(screen.getAllByText('$182.98').length).toBeGreaterThan(0);
    });

    it('renders the "Place your order" button', () => {
        renderPayment();
        expect(screen.getByText(/place your order/i)).toBeInTheDocument();
    });

    it('calls POST /api/orders when Place your order is clicked', async () => {
        renderPayment();
        await userEvent.click(screen.getByText(/place your order/i));
        expect(axios.post).toHaveBeenCalledWith('/api/orders');
    });

    it('calls loadCart after placing order', async () => {
        renderPayment();
        await userEvent.click(screen.getByText(/place your order/i));
        expect(loadCart).toHaveBeenCalledTimes(1);
    });
});
