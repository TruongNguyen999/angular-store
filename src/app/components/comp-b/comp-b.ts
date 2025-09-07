import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { CommonModule } from '@angular/common';
import { filter } from 'rxjs/operators';

// Store
import { selectUserPermission } from '../../store/user/user-info.selectors';
import { Permission } from '../../models/user/user-info.model';

@Component({
  selector: 'app-comp-b',
  imports: [CommonModule],
  templateUrl: './comp-b.html',
  styleUrl: './comp-b.css',
})
export class CompB {
  role$: Observable<Permission>;

  constructor(private store: Store) {
    this.role$ = this.store
      .select(selectUserPermission)
      .pipe(filter((permission): permission is Permission => permission !== undefined));
  }
}
