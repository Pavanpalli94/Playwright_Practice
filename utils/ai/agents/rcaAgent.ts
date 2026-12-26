export interface RcaVerdict {
  severity: string;
  priority: string;
  rootCause: string;
  fixes: string[];
}

export async function analyzeFailure(_input?: unknown): Promise<RcaVerdict> {
  return {
    severity: 'Unknown',
    priority: 'Normal',
    rootCause: 'AI analysis unavailable.',
    fixes: ['Configure an LLM API provider to enable RCA analysis.'],
  };
}
