import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';
import { Store } from '@ngrx/store';
import { filter } from 'rxjs/operators';

// Store
import { selectUserPermission } from '../../store/user/user-info.selectors';
import { Permission } from '../../models/user/user-info.model';

@Component({
  selector: 'app-comp-c',
  imports: [CommonModule],
  templateUrl: './comp-c.html',
  styleUrl: './comp-c.css',
})
export class CompC {
  role$: Observable<Permission>;

  constructor(private store: Store) {
    this.role$ = this.store
      .select(selectUserPermission)
      .pipe(filter((permission): permission is Permission => permission !== undefined));
  }
}
