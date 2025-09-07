import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { UserService } from '../../core/services/user.services';
import { loadUserInfo, loadUserInfoSuccess, loadUserInfoFailure } from './user-info.action';
import { catchError, map, mergeMap, of } from 'rxjs';

@Injectable()
export class UserEffects {
  private actions$ = inject(Actions);
  private userService = inject(UserService);

  loadUserInfo$ = createEffect(() =>
    this.actions$.pipe(
      ofType(loadUserInfo),
      mergeMap(() =>
        this.userService.getUserInfo().pipe(
          map((userInfo) => loadUserInfoSuccess({ userInfo })),
          catchError((error) => of(loadUserInfoFailure({ error })))
        )
      )
    )
  );
}
