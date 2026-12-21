import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Product } from './product';
import { Discount } from '../discount';
import { vi } from 'vitest';

describe('Product', () => {
  let component: Product;
  let fixture: ComponentFixture<Product>;
  let mockDiscountService: { getDiscountPercentage: ReturnType<typeof vi.fn> };

  beforeEach(async () => {

    mockDiscountService = {
      getDiscountPercentage: vi.fn(),
    };

    await TestBed.configureTestingModule({
      imports: [Product],
      providers: [
        {
          provide: Discount,
          useValue: mockDiscountService,
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(Product);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('final price for 0% discount', () => {
    mockDiscountService.getDiscountPercentage.mockReturnValue(0);

    const result = component.calculateFinalPrice();

    expect(mockDiscountService.getDiscountPercentage).toHaveBeenCalled();
    expect(result).toBe(2000);
    expect(component.finalPrice).toBe(2000);
  });

  it('final price for 10% discount', () => {
    mockDiscountService.getDiscountPercentage.mockReturnValue(10);

    const result = component.calculateFinalPrice();

    expect(mockDiscountService.getDiscountPercentage).toHaveBeenCalled();
    expect(result).toBe(1800);
    expect(component.finalPrice).toBe(1800);
  });

  it('final price for 25% discount', () => {
    mockDiscountService.getDiscountPercentage.mockReturnValue(25);

    const result = component.calculateFinalPrice();

    expect(mockDiscountService.getDiscountPercentage).toHaveBeenCalled();
    expect(result).toBe(1500);
    expect(component.finalPrice).toBe(1500);
  });

  it('final price for 50% discount', () => {
    mockDiscountService.getDiscountPercentage.mockReturnValue(50);

    const result = component.calculateFinalPrice();

    expect(mockDiscountService.getDiscountPercentage).toHaveBeenCalled();
    expect(result).toBe(1000);
    expect(component.finalPrice).toBe(1000);
  });
  
  it('final price for 100% discount', () => {
    mockDiscountService.getDiscountPercentage.mockReturnValue(100);

    const result = component.calculateFinalPrice();

    expect(mockDiscountService.getDiscountPercentage).toHaveBeenCalled();
    expect(result).toBe(0);
    expect(component.finalPrice).toBe(0);
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
