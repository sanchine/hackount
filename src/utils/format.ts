export function formatAmount(kopecks: number): string {
    return (kopecks / 100).toFixed(2);
}