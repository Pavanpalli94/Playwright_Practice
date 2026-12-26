export interface BuildSummary {
  runId: string;
  tests: Record<string, 'passed' | 'failed' | 'skipped' | 'timedOut'>;
}

export interface FlakyResult {
  flaky: string[];
  failing: string[];
  counts: {
    flaky: number;
    failing: number;
    total: number;
  };
  summary?: string;
}

export async function analyzeFlaky(
  prev: BuildSummary,
  curr: BuildSummary,
  _hasApiKey?: boolean,
): Promise<FlakyResult> {
  const flaky: string[] = [];
  const failing: string[] = [];

  for (const [testName, currentStatus] of Object.entries(curr.tests)) {
    if (currentStatus === 'failed' || currentStatus === 'timedOut') {
      failing.push(testName);
    }
    if (
      prev.tests[testName] &&
      prev.tests[testName] !== currentStatus &&
      (prev.tests[testName] === 'passed' || currentStatus === 'passed')
    ) {
      flaky.push(testName);
    }
  }

  return {
    flaky,
    failing,
    counts: {
      flaky: flaky.length,
      failing: failing.length,
      total: Object.keys(curr.tests).length,
    },
  };
}
