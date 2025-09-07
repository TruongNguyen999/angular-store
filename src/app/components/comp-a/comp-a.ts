import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { Store } from '@ngrx/store';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { filter } from 'rxjs/operators';

// Store
import { selectUserPermission } from '../../store/user/user-info.selectors';
import { Permission } from '../../models/user/user-info.model';

@Component({
  selector: 'app-comp-a',
  imports: [CommonModule, FormsModule],
  standalone: true,
  templateUrl: './comp-a.html',
  styleUrl: './comp-a.css',
})
export class CompA {
  role$: Observable<Permission>;

  constructor(private store: Store) {
    this.role$ = this.store
      .select(selectUserPermission)
      .pipe(filter((permission): permission is Permission => permission !== undefined));

    // Log dữ liệu khi có giá trị mới
    this.role$.subscribe((role) => {
      console.log('🟢 Role từ store:', role);
    });
  }
}
