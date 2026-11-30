import { Observable, defer, interval, map, startWith } from 'rxjs';

/** Emits elapsed whole seconds from the authoritative game start timestamp. */
export function createGameTimer(startedAt: number, now: () => number = () => Date.now()): Observable<number> {
  return defer(() => interval(1000).pipe(
    startWith(0),
    map(() => Math.max(0, Math.floor((now() - startedAt) / 1000))),
  ));
}

export function formatGameTime(seconds: number): string {
  const safeSeconds = Math.max(0, Math.floor(seconds));
  const hours = Math.floor(safeSeconds / 3600);
  const minutes = Math.floor((safeSeconds % 3600) / 60);
  const remainder = safeSeconds % 60;
  const pad = (value: number) => String(value).padStart(2, '0');
  return hours > 0 ? `${pad(hours)}:${pad(minutes)}:${pad(remainder)}` : `${pad(minutes)}:${pad(remainder)}`;
}

export function formatFriendlyDuration(seconds: number): string {
  const safeSeconds = Math.max(0, Math.floor(seconds));
  const hours = Math.floor(safeSeconds / 3600);
  const minutes = Math.floor((safeSeconds % 3600) / 60);
  const remainder = safeSeconds % 60;
  if (hours > 0) {
    return `${hours} h ${minutes} min ${remainder} s`;
  }
  if (minutes > 0) {
    return `${minutes} min ${remainder} s`;
  }
  return `${remainder} s`;
}
