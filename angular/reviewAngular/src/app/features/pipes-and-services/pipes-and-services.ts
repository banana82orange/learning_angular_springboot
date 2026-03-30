import { Component } from '@angular/core';
import { TruncatePipePipe } from '@pipes/truncate-pipe-pipe';
import { CapitalizePipe } from '@pipes/CapitalizePipe';
import { SafeHtmlPipe } from '@pipes/SafeHtmlPipe';

@Component({
  selector: 'app-pipes-and-services',
  imports: [TruncatePipePipe, CapitalizePipe, SafeHtmlPipe],
  templateUrl: './pipes-and-services.html',
  styleUrl: './pipes-and-services.css',
})
export class PipesAndServices {
  text: string = 'hello world';
  html: string = '<h1>hello world</h1>';
}
