import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StaffCard } from './staff-card';

describe('StaffCard', () => {
  let component: StaffCard;
  let fixture: ComponentFixture<StaffCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StaffCard],
    }).compileComponents();

    fixture = TestBed.createComponent(StaffCard);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('staff', {
      id: 1, name: 'Dr. Test', department: 'Engineering', role: 'Professor',
      bio: 'Teaches things.', quote: 'Keep learning.', photo: 'test.jpg', featured: false,
    });
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});