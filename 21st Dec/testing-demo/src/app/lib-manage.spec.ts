import { TestBed } from '@angular/core/testing';
import { LibManage } from './lib-manage';

describe('LibManage', () => {
  let service: LibManage;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LibManage);
  });

  it('No of books Availbale', () => {
    expect(service.getAvailableBooks()).toBe(50);
  });

  it('Adding Books',()=>{
    expect(service.addBooks(10)).toBe(60);
  });

  it('Borrowing available Books',()=>{
    expect(service.borrowBooks(10)).toBe(40);
  });

  it('Borrowing Books more than available',()=>{
    expect(service.borrowBooks(60)).toBe(-1);
  });

  it('Borrowing and Returning Books',()=>{
    expect(service.borrowBooks(10)).toBe(40);
    expect(service.returnBooks(5)).toBe(45);
  });

  it('checking Availability',()=>{
    expect(service.isAvailable(20)).toBe(true);
  });

  it('checking Availability for Unavailable Books',()=>{
    expect(service.isAvailable(100)).toBe(false);
  });

  it('Adding negative quantity',()=>{
    expect(service.addBooks(-10)).toBe(50);
  });

});
