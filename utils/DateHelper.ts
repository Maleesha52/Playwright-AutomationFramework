export class DateHelper {
  static readonly FORMAT_DEFAULT  = 'MM/dd/yyyy';
  static readonly FORMAT_ISO      = 'yyyy-MM-dd';
  static readonly FORMAT_DISPLAY  = 'MMMM d, yyyy';

  static today(separator = '/'): string {
    const d = new Date();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    const yy = d.getFullYear();
    return `${mm}${separator}${dd}${separator}${yy}`;
  }

  static addDays(days: number, separator = '/'): string {
    const d = new Date();
    d.setDate(d.getDate() + days);
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    const yy = d.getFullYear();
    return `${mm}${separator}${dd}${separator}${yy}`;
  }

  static subtractDays(days: number, separator = '/'): string {
    return DateHelper.addDays(-days, separator);
  }

  static timestamp(): string {
    return new Date().toISOString().replace(/[:.]/g, '-');
  }

  static currentYear(): number {
    return new Date().getFullYear();
  }

  static toIso(dateStr: string): string {
    return new Date(dateStr).toISOString().split('T')[0];
  }
}
