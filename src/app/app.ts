import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Store } from '@ngrx/store';

// Components
import { CompA } from './components/comp-a/comp-a';
import { CompB } from './components/comp-b/comp-b';
import { CompC } from './components/comp-c/comp-c';
import { loadUserInfo } from './store/user/user-info.action';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CompA, CompB, CompC],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit{
  constructor(private store: Store) {}

  ngOnInit(): void {
    this.store.dispatch(loadUserInfo()); // call API ngay khi app load
  }
}
