import { Component } from '@angular/core';
import { IconLink, LinkIconsComponent } from '../link-icons.component';
import { ARTIST_SOCIALS } from '../artist-socials';

interface Artist {
  name: string;
  bio: string;
  imageUrl: string;
  links: IconLink[]; // add { kind: 'instagram' | 'spotify' | 'facebook' | ..., url } entries here
  active: boolean;
}

@Component({
  selector: 'app-artists',
  imports: [LinkIconsComponent],
  template: `
    <h1>Artists</h1>
    <h2 class="section-title">Active</h2>
    <div class="grid h-grid">
      @for (a of active; track a.name) {
        <article class="card h-card">
          <img [src]="a.imageUrl" [alt]="a.name" loading="lazy" />
          <div class="card-body">
            <h2>{{ a.name }}</h2>
            <p>{{ a.bio }}</p>
            <app-link-icons [links]="allLinks(a)" />
          </div>
        </article>
      }
    </div>
    <h2 class="section-title">Past artists</h2>
    <div class="grid h-grid">
      @for (a of past; track a.name) {
        <article class="card h-card">
          <img [src]="a.imageUrl" [alt]="a.name" loading="lazy" />
          <div class="card-body">
            <h2>{{ a.name }}</h2>
            <p>{{ a.bio }}</p>
            <app-link-icons [links]="allLinks(a)" />
          </div>
        </article>
      }
    </div>
    <p class="muted">
      Want to be on this list? We're open for submissions —
      <a href="mailto:healthinspectorrecords@gmail.com">get in touch</a>.
    </p>
  `
})
export class ArtistsComponent {
  artists: Artist[] = [
    {
      name: 'Hussies',
      bio: 'Long-standing Omaha rock band with a wide breadth of output, spanning hardcore punk to straight-up songwriter guitar jams.',
      imageUrl: '/assets/hussies.jpg',
      links: [{ kind: 'bandcamp', url: 'https://hussiesband.bandcamp.com' }],
      active: false
    },
    {
      name: 'Screaming Plastic',
      bio: 'A collective of Omaha and San Francisco-based improvisers creating soundscapes that range from ambient and open to dissonant and overbearing. Their latest album was supported by a New Music USA project grant.',
      imageUrl: '/assets/screamingplastic.jpg',
      links: [{ kind: 'bandcamp', url: 'https://screamingplastic.bandcamp.com' }],
      active: false
    },
    {
      name: 'FiFi NoNo',
      bio: 'Hardcore punk meets industrial metal: angular riffs, washed-out vocals and an overall heavy aesthetic.',
      imageUrl: '/assets/fifinono.jpg',
      links: [{ kind: 'bandcamp', url: 'https://fifinono.bandcamp.com' }],
      active: false
    },
    {
      name: 'Ben Eisenberger',
      bio: 'Melancholy, forlorn fingerpicking folk from the weird dude in the corner.',
      imageUrl: '/assets/beneisenberger.jpg',
      links: [{ kind: 'bandcamp', url: 'https://beneisenberger.bandcamp.com' }],
      active: true
    },
    {
      name: 'Tom Bartolomei',
      bio: 'Country-tinged folk from the lead force behind Hussies, exploring love, loss and introspection with a bit of wit and an appreciation for the beauty of nature.',
      imageUrl: '/assets/tombartolomei.jpg',
      links: [{ kind: 'bandcamp', url: 'https://tombartolomei.bandcamp.com' }],
      active: true
    },
    {
      name: 'B.B. Sledge',
      bio: 'Solo-turned-duo project of Andy Cubrich and Ryan Menchaca: refreshingly interesting indie songwriting with a heavy backbeat and lyrics that take you down a rabbit hole.',
      imageUrl: '/assets/bbsledge.jpg',
      links: [{ kind: 'bandcamp', url: 'https://bbsledge.bandcamp.com' }],
      active: false
    },
    {
      name: 'apologies',
      bio: "Blake Kostszewa's goth and new-wave project.",
      imageUrl: '/assets/apologies.jpg',
      links: [{ kind: 'bandcamp', url: 'https://apologiesband.bandcamp.com' }],
      active: true
    }
  ];

  allLinks(a: Artist): IconLink[] {
    return [...a.links, ...(ARTIST_SOCIALS[a.name] ?? [])];
  }

  get active() {
    return this.artists.filter(a => a.active);
  }

  get past() {
    return this.artists.filter(a => !a.active);
  }
}
