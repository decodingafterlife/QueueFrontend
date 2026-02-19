import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QueueTable } from './queue-table';

describe('QueueTable', () => {
  let component: QueueTable;
  let fixture: ComponentFixture<QueueTable>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [QueueTable]
    })
    .compileComponents();

    fixture = TestBed.createComponent(QueueTable);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
