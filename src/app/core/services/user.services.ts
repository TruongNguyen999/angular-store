import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { UserInfo } from '../../models/user/user-info.model';

@Injectable({ providedIn: 'root' })
export class UserService {
  private apiUrl = 'https://db-react-native.onrender.com/userInfo'; // thay bằng API thật
  constructor(private http: HttpClient) {}

  getUserInfo(): Observable<UserInfo> {
    return this.http.get<UserInfo>(this.apiUrl).pipe(
      map((res) => {
        return res;
      })
    );
  }
}
