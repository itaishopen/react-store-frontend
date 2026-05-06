export function moneyFormat(amountCents: number) {
    return `$${(amountCents / 1000).toFixed(2)}`
}