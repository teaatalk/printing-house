import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrinterNewProduct } from './printer-new-product';

describe('PrinterNewProduct', () => {
  let component: PrinterNewProduct;
  let fixture: ComponentFixture<PrinterNewProduct>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PrinterNewProduct]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PrinterNewProduct);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
