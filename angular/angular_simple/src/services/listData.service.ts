import { Injectable } from "@angular/core";
import { HttpClient } from '@angular/common/http';
import { Observable } from "rxjs";

@Injectable({ providedIn: 'root' })
export class ListDataService {
    url = "https://e07d3ed1-203c-404f-a26d-20a25e81c408.mock.pstmn.io/listData"

    constructor(private http: HttpClient) { }

    getListData(): Observable<any> {
        return this.http.get(this.url);
    }
}