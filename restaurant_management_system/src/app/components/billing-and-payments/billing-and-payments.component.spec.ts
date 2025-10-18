import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BillingAndPaymentsComponent } from './billing-and-payments.component';

describe('BillingAndPaymentsComponent', () => {
  let component: BillingAndPaymentsComponent;
  let fixture: ComponentFixture<BillingAndPaymentsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BillingAndPaymentsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BillingAndPaymentsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
