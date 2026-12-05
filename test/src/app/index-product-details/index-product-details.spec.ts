import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IndexProductDetails } from './index-product-details';

describe('IndexProductDetails', () => {
  let component: IndexProductDetails;
  let fixture: ComponentFixture<IndexProductDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IndexProductDetails]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IndexProductDetails);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
