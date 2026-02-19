export interface QueueRecord {
  id?: string; // Optional because MongoDB generates it
  queueName: string;
  documentType: string;
  activeQueues: number;
  assignedDocuments: number;
}