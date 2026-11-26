import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { JournalEntry, SaveJournalEntry, PagedResult, TrialBalanceRow } from '../models/journal.model';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class JournalService {
  private http = inject(HttpClient);
  private base = `${environment.apiUrl}/journal`;

  getPaged(from?: string, to?: string, page = 1, pageSize = 20): Observable<PagedResult<JournalEntry>> {
    let params = new HttpParams().set('page', page).set('pageSize', pageSize);
    if (from) params = params.set('from', from);
    if (to)   params = params.set('to', to);
    return this.http.get<PagedResult<JournalEntry>>(this.base, { params });
  }

  getById(id: string): Observable<JournalEntry> {
    return this.http.get<JournalEntry>(`${this.base}/${id}`);
  }

  create(dto: SaveJournalEntry): Observable<{ id: string }> {
    return this.http.post<{ id: string }>(this.base, dto);
  }

  delete(id: string): Observable<void> {
    return this.http.delete<void>(`${this.base}/${id}`);
  }

  getTrialBalance(from: string, to: string): Observable<TrialBalanceRow[]> {
    const params = new HttpParams().set('from', from).set('to', to);
    return this.http.get<TrialBalanceRow[]>(`${environment.apiUrl}/reports/trial-balance`, { params });
  }
}
