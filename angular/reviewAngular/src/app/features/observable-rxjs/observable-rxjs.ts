import { Component, effect, inject, model, signal } from '@angular/core';
import { takeUntilDestroyed, toObservable, toSignal } from '@angular/core/rxjs-interop';
import { Jsonplaceholder } from 'shared/service/jsonplaceholder';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { catchError, debounceTime, distinctUntilChanged, merge, of, skip, Subject, switchMap, tap } from 'rxjs';
import { PostModel } from 'shared/service/model/postModel';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { MatTabsModule } from '@angular/material/tabs';

@Component({
  selector: 'app-observable-rxjs',
  imports: [MatCardModule, MatButtonModule, MatFormFieldModule, MatInputModule, FormsModule, MatTabsModule],
  templateUrl: './observable-rxjs.html',
  styleUrl: './observable-rxjs.css',
})
export class ObservableRxjs {

  private readonly jsonplaceholder = inject(Jsonplaceholder);
  private refreshTrigger$ = new Subject<void>();
  private refreshTriggerWithToSignal$ = new Subject<void>();
  bindingInputTrigger = model<string>('');
  bindingInput = model<string>('');
  signalPosts = signal<PostModel[]>([]);
  signalPostsWithToSignal = signal<PostModel[]>([]);



  posts = toSignal(
    merge(
      toObservable(this.bindingInputTrigger).pipe(
        skip(1),
        debounceTime(1000),
        distinctUntilChanged()
      ),
      this.refreshTriggerWithToSignal$
    ).pipe(
      switchMap(() => this.jsonplaceholder.getPosts()),
    ),
    { initialValue: [] as PostModel[] } // Angular จะรู้เองว่านี่คือ PostModel[] จาก Generic ด้านบน
  );


  // obj = merge(
  //   toObservable(this.bindingInput).pipe(
  //     skip(1),
  //     debounceTime(500),
  //     distinctUntilChanged()
  //   ),
  //   this.refreshTrigger$
  // ).pipe(
  //   takeUntilDestroyed(),
  //   switchMap(() => this.jsonplaceholder.getPosts()),
  // ).subscribe((res) => {
  //   this.signalPosts.set(res);
  // })


  constructor() {
    effect(() => {
      this.signalPostsWithToSignal.set(this.posts());
    })

    const obj = merge(
      toObservable(this.bindingInput).pipe(
        skip(1),
        debounceTime(500),
        distinctUntilChanged()
      ),
      this.refreshTrigger$
    ).pipe(
      takeUntilDestroyed(),
      switchMap(() => this.jsonplaceholder.getPosts()),
    ).subscribe((res) => {
      this.signalPosts.set(res);
    })

  }

  getPosts() {
    this.refreshTrigger$.next();
  }
  getPostsWithToSignal() {
    this.refreshTriggerWithToSignal$.next();
  }
  clearPosts() {
    this.signalPosts.set([]);
  }
  clearPostsWithToSignal() {
    this.signalPostsWithToSignal.set([]);
  }
  postPosts() {
    this.jsonplaceholder.postPosts({
      id: 1,
      title: 'foo',
      body: 'bar',
      userId: 1,
    }).subscribe((res) => {
      console.log(res);
    })
  }

}
