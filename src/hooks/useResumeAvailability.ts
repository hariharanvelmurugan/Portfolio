import { useEffect, useState } from 'react';
import { personal } from '../data/personal';

export type ResumeStatus = 'checking' | 'available' | 'unavailable';

let cachedStatus: ResumeStatus | null = null;

async function checkResume(): Promise<ResumeStatus> {
  if (cachedStatus) return cachedStatus;
  try {
    const response = await fetch(personal.resumePath, { method: 'HEAD' });
    const contentType = response.headers.get('content-type') ?? '';
    // Some SPA hosts answer missing files with 200 + text/html (index fallback).
    cachedStatus =
      response.ok && !contentType.includes('text/html') ? 'available' : 'unavailable';
  } catch {
    cachedStatus = 'unavailable';
  }
  return cachedStatus;
}

/**
 * Gracefully detects whether the real resume PDF exists at /resume.
 * Download buttons stay disabled until the actual file is supplied.
 */
export function useResumeAvailability(): ResumeStatus {
  const [status, setStatus] = useState<ResumeStatus>(cachedStatus ?? 'checking');

  useEffect(() => {
    if (cachedStatus) return;
    let cancelled = false;
    void checkResume().then((result) => {
      if (!cancelled) setStatus(result);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return status;
}
