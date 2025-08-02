import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OrderCenterComponent } from './order-center.component';

describe('OrderCenterComponent', () => {
  let component: OrderCenterComponent;
  let fixture: ComponentFixture<OrderCenterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OrderCenterComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OrderCenterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
