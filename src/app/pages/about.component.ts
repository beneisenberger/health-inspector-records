import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  template: `
    <h1>About</h1>
    <img class="wide" src="/assets/logo-text.png" alt="Health Inspector Records" />
    <div class="prose">
      <p>
        Health Inspector is a small independent record label in <strong>Omaha, Nebraska</strong>, trying to get our
        corner of the world out into the universe and our releases into as many ears and hands as possible.
      </p>
      <p>
        We started in 2016, mostly to put out our own music, and have since grown into a steady stream of cassettes, CDs,
        digital releases and, more recently, vinyl. Our tapes are dubbed and assembled by hand in Omaha.
      </p>
      <h2>Open for submissions</h2>
      <p>
        We're always looking for new music. If you make something you think belongs here, email us a link to your music
        and a few words about yourself at
        <a href="mailto:healthinspectorrecords@gmail.com">healthinspectorrecords@gmail.com</a>.
      </p>
    </div>
  `
})
export class AboutComponent {}
