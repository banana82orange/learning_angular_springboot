import {
  Directive,
  ElementRef,
  Input,
  OnChanges,
  Renderer2,
  SimpleChanges,
} from '@angular/core';

@Directive({
  selector: '[AutocompleteHighlight]',
  standalone: true,
})
export class AutocompleteHighlightDirective implements OnChanges {
  @Input() termInput: string = '';
  @Input() textOption: string = '';

  colorhighlight = '#56e85b73';

  constructor(
    private el: ElementRef,
    private renderer: Renderer2,
  ) {}

  ngOnChanges(_: SimpleChanges): void {
    const safe = this.buildSafeHtml(
      this.textOption ?? '',
      this.termInput ?? '',
    );
    this.renderer.setProperty(this.el.nativeElement, 'innerHTML', safe);
  }

  /** escape html */
  private escapeHtml(text: string): string {
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /** escape regex */
  private escapeRegExp(text: string): string {
    return text.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&');
  }

  private buildSafeHtml(optionText: string, term: string): string {
    if (!term) return this.escapeHtml(optionText);

    // 1. escape term เพื่อสร้าง regex pattern ให้หาด้วย special chars ได้
    const re = new RegExp(this.escapeRegExp(term), 'gi');

    // 2. replace optionText ด้วย pattern สำหรับ replace tag <b>
    const marked = optionText.replace(re, (m) => `<<<b>>>${m}<<<b_end>>>`);

    // 3. escape ทั้งข้อความ ป้องกัน XSS ทำงาน
    let escaped = this.escapeHtml(marked);

    // 4. แทน <<<b>>> และ <<<b_end>>> ให้เป็น tag <b> style
    // case ที่เจอคือมื่อ term มี special chars เช่น l จะทำให้มัน display เป็น &lt; ออกมาด้วย
    escaped = escaped
      .replace(
        /&lt;&lt;&lt;b&gt;&gt;&gt;/g,
        `<b style="background-color:${this.colorhighlight}; pointer-events:none;">`,
      )
      .replace(/&lt;&lt;&lt;b_end&gt;&gt;&gt;/g, '</b>');

    return escaped;
  }
}
