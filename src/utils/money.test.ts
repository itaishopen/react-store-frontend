import { moneyFormat } from './money';

describe('moneyFormat', () => {
    it('formats zero cents as $0.00', () => {
        expect(moneyFormat(0)).toBe('$0.00');
    });

    it('formats whole dollar amounts', () => {
        expect(moneyFormat(1000)).toBe('$1.00');
        expect(moneyFormat(10000)).toBe('$10.00');
    });

    it('formats amounts with cents', () => {
        expect(moneyFormat(2499)).toBe('$2.50');
        expect(moneyFormat(89990)).toBe('$89.99');
    });

    it('rounds to 2 decimal places', () => {
        expect(moneyFormat(1)).toBe('$0.00');
        expect(moneyFormat(5)).toBe('$0.01');
    });

    it('formats large amounts', () => {
        expect(moneyFormat(1000000)).toBe('$1000.00');
    });
});
