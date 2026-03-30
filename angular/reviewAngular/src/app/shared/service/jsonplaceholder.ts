import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { debounceTime, filter, map, of, switchMap, tap } from 'rxjs';
import { PostModel } from './model/postModel';

@Injectable({
  providedIn: 'root',
})
export class Jsonplaceholder {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'https://jsonplaceholder.typicode.com';

  getPosts() {
    return this.http.get<PostModel[]>(`${this.baseUrl}/posts`).pipe(
      filter((res: PostModel[]) => res.length > 0),
      map((res: PostModel[]) => res.filter((item: PostModel) => item.userId === 1)),
      switchMap((res: PostModel[]) => of(res))
    );
  }
  postPosts(post: PostModel) {
    return this.http.post<PostModel>(`${this.baseUrl}/posts`, post);
  }
}
