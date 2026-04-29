import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IconNotifications } from './icon-notifications';

describe('IconNotifications', () => {
  let component: IconNotifications;
  let fixture: ComponentFixture<IconNotifications>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IconNotifications],
    }).compileComponents();

    fixture = TestBed.createComponent(IconNotifications);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
