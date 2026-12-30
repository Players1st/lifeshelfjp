/** 日本時間での西暦。GitHub Actions（UTC）や海外からの閲覧でも同じ年になる。 */
export function yearInJapan(date: Date = new Date()): number {
  const year = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Tokyo', year: 'numeric' }).format(date);
  return Number(year);
}
