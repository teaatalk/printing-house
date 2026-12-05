import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrinterBids } from './printer-bids';

describe('PrinterBids', () => {
  let component: PrinterBids;
  let fixture: ComponentFixture<PrinterBids>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PrinterBids]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PrinterBids);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
