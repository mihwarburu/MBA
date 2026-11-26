import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AccountNode, SaveAccountNode } from '../models/account.model';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class AccountService {
  private http = inject(HttpClient);
  private base = `${environment.apiUrl}/accounts`;

  getTree(): Observable<AccountNode[]> {
    return this.http.get<AccountNode[]>(`${this.base}/tree`);
  }

  getFlat(): Observable<AccountNode[]> {
    return this.http.get<AccountNode[]>(this.base);
  }

  getById(id: string): Observable<AccountNode> {
    return this.http.get<AccountNode>(`${this.base}/${id}`);
  }

  save(dto: SaveAccountNode): Observable<{ id: string }> {
    return this.http.post<{ id: string }>(this.base, dto);
  }

  delete(id: string): Observable<void> {
    return this.http.delete<void>(`${this.base}/${id}`);
  }
}
