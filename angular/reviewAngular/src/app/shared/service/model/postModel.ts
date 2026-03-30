import { Injectable } from "@angular/core";

@Injectable({
    providedIn: 'root',
})
export class PostModel {
    userId: number = 0;
    id: number = 0;
    title: string = '';
    body: string = '';
}