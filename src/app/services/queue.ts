import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { QueueRecord } from '../models/queue-record.model';

@Injectable({
  providedIn: 'root'
})
export class QueueService {
  // Make sure this URL matches your .NET backend URL!
  // Check your launchSettings.json in .NET to confirm the port.
  private apiUrl = 'https://localhost:7123/api/queue'; 

  constructor(private http: HttpClient) { }

  // GET: Fetch all records for Page 2 (Table)
  getRecords(): Observable<QueueRecord[]> {
    return this.http.get<QueueRecord[]>(this.apiUrl);
  }

  // POST: Send a new record from Page 1 (Form)
  addRecord(record: QueueRecord): Observable<QueueRecord> {
    return this.http.post<QueueRecord>(this.apiUrl, record);
  }
}