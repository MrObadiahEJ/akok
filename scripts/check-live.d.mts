export type LiveCheckResult = {
  ok: boolean;
  base: string;
  checks: number;
  failures: string[];
  notes: string[];
};

export declare const DEFAULT_LIVE_URL: string;

export declare function checkSite(
  baseUrl: string,
  options?: { fetchImpl?: typeof fetch; routes?: string[] },
): Promise<LiveCheckResult>;
