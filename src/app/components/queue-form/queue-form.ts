import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

// Make sure these paths match where your files actually are!
import { QueueService } from '../../services/queue';
import { QueueRecord } from '../../models/queue-record.model';

@Component({
  selector: 'app-queue-form',
  standalone: true,
  imports: [CommonModule, FormsModule], // Required for the form to work
  templateUrl: './queue-form.html',
  styleUrls: ['./queue-form.css']
})
export class QueueFormComponent {
  // This object perfectly matches your C# Model
  record: QueueRecord = {
    queueName: '',
    documentType: '',
    activeQueues: 0,
    assignedDocuments: 0
  };

  constructor(private queueService: QueueService, private router: Router) {}

  onSubmit() {
    // This calls your C# backend!
    this.queueService.addRecord(this.record).subscribe({
      next: (response) => {
        alert('Record saved successfully!');
        // Redirect to Page 2 (The Table)
        this.router.navigate(['/table']); 
      },
      error: (error) => {
        console.error('There was an error!', error);
        alert('Failed to save the record. Check console for details.');
      }
    });
  }
}