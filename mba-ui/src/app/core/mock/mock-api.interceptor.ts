import { HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { ACCOUNTS_FLAT, ACCOUNTS_TREE, JOURNAL_ENTRIES, TRIAL_BALANCE } from './mock-data';

export const mockApiInterceptor: HttpInterceptorFn = (req, next) => {
  const url    = req.url;
  const method = req.method;

  const ok = (body: unknown, ms = 220) =>
    of(new HttpResponse({ status: 200, body })).pipe(delay(ms));

  const noContent = (ms = 250) =>
    of(new HttpResponse({ status: 204, body: null })).pipe(delay(ms));

  // ── Accounts ───────────────────────────────────────────────────
  if (method === 'GET' && url.includes('/accounts/tree'))
    return ok(ACCOUNTS_TREE);

  if (method === 'GET' && /\/accounts$/.test(url))
    return ok(ACCOUNTS_FLAT);

  if (method === 'GET' && /\/accounts\/[^/?]+$/.test(url)) {
    const id = url.split('/').pop()!;
    return ok(ACCOUNTS_FLAT.find(a => a.id === id) ?? null);
  }

  if ((method === 'POST' || method === 'PUT') && url.includes('/accounts'))
    return ok({ id: 'mock-' + Date.now() }, 350);

  if (method === 'DELETE' && url.includes('/accounts'))
    return noContent();

  // ── Trial balance ───────────────────────────────────────────────
  if (method === 'GET' && url.includes('/reports/trial-balance'))
    return ok(TRIAL_BALANCE, 350);

  // ── Journal ─────────────────────────────────────────────────────
  if (method === 'GET' && /\/journal$/.test(url)) {
    const p       = req.params;
    const page    = +(p.get('page')     ?? 1);
    const size    = +(p.get('pageSize') ?? 20);
    const from    = p.get('from');
    const to      = p.get('to');

    let items = [...JOURNAL_ENTRIES].sort((a, b) => b.date.localeCompare(a.date));
    if (from) items = items.filter(e => e.date >= from);
    if (to)   items = items.filter(e => e.date <= to);

    const total      = items.length;
    const totalPages = Math.ceil(total / size);
    return ok({ items: items.slice((page - 1) * size, page * size), total, page, pageSize: size, totalPages });
  }

  if (method === 'GET' && /\/journal\/[^/?]+$/.test(url)) {
    const id = url.split('/').pop()!;
    return ok(JOURNAL_ENTRIES.find(e => e.id === id) ?? null);
  }

  if (method === 'POST' && /\/journal$/.test(url))
    return ok({ id: 'mock-' + Date.now() }, 400);

  if (method === 'DELETE' && /\/journal\/[^/?]+$/.test(url))
    return noContent(300);

  return next(req);
};
