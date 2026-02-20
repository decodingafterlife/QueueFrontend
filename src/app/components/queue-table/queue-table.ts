import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

// **IMPORTANT: Adjust this path just like you did for the form!**
// If your service file is just 'queue.ts', use: '../../services/queue'
import { QueueService } from '../../services/queue';
import { QueueRecord } from '../../models/queue-record.model';

@Component({
  selector: 'app-queue-table',
  standalone: true,
  imports: [CommonModule], // Required to use *ngFor and *ngIf in the HTML
  templateUrl: './queue-table.html',
  styleUrls: ['./queue-table.css']
})
export class QueueTableComponent implements OnInit {
  records: QueueRecord[] = [];

  constructor(private queueService: QueueService) {}

  // This runs automatically when the page loads
  ngOnInit(): void {
    this.loadRecords();
  }

  loadRecords() {
    this.queueService.getRecords().subscribe({
      next: (data) => {
        console.log('Data from Backend:', data); // <-- ADD THIS LINE
        this.records = data; 
      },
      error: (error) => {
        console.error('Error fetching records:', error);
      }
    });
  }
}