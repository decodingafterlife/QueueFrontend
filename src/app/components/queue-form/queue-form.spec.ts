import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QueueForm } from './queue-form';

describe('QueueForm', () => {
  let component: QueueForm;
  let fixture: ComponentFixture<QueueForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [QueueForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(QueueForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
