import { Component, input } from '@angular/core';
import { ICON_LABELS, ICON_PATHS } from './icon-paths';

export interface IconLink {
  kind: string; // key in ICON_PATHS
  url: string;
}

@Component({
  selector: 'app-link-icons',
  template: `
    <div class="icon-links">
      @for (l of links(); track l.kind) {
        <a [href]="l.url" target="_blank" rel="noopener" [attr.aria-label]="label(l.kind)" [attr.title]="label(l.kind)">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path [attr.d]="path(l.kind)" /></svg>
        </a>
      }
    </div>
  `
})
export class LinkIconsComponent {
  links = input.required<IconLink[]>();
  path = (k: string) => ICON_PATHS[k];
  label = (k: string) => ICON_LABELS[k] ?? k;
}
