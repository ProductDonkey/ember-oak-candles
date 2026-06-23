export interface ChartData {
  rank: number;
  name: string;
  ticker: string;
  weight: number;
  /** Downsampled daily closing prices over ~2 years, ascending. */
  points: number[];
  lastPrice: number;
  /** Percent change from the first to the last point (~2 years). */
  changePct: number;
  currency: string;
  /** False when price data could not be fetched for this symbol. */
  ok: boolean;
}
