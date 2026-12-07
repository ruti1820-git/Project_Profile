import { DOCUMENT } from '@angular/common';
import { effect, inject, Injectable, signal } from '@angular/core';
import { STRINGS, StringKey } from './strings';

export type Lang = 'en' | 'he';

const STORAGE_KEY = 'site-lang';

/** Site language (English / Hebrew). Remembers the visitor's choice. */
@Injectable({ providedIn: 'root' })
export class LangService {
  private readonly doc = inject(DOCUMENT);
  readonly lang = signal<Lang>(this.initial());

  constructor() {
    effect(() => {
      const lang = this.lang();
      const html = this.doc.documentElement;
      html.lang = lang;
      html.dir = lang === 'he' ? 'rtl' : 'ltr';
      try {
        localStorage.setItem(STORAGE_KEY, lang);
      } catch {
        /* storage not available — ignore */
      }
    });
  }

  get isHe() {
    return this.lang() === 'he';
  }

  toggle() {
    this.lang.update((l) => (l === 'he' ? 'en' : 'he'));
  }

  /** Translate a UI string */
  t(key: StringKey): string {
    return STRINGS[key][this.lang()];
  }

  /** Pick the Hebrew or English version of a value */
  pick<T>(en: T, he: T): T {
    return this.lang() === 'he' ? he : en;
  }

  private initial(): Lang {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'he' || saved === 'en') return saved;
    } catch {
      /* ignore */
    }
    return 'en';
  }
}
