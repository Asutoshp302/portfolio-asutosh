import { Component } from '@angular/core';


import { Hero } from './components/hero/hero';
import { Header } from './components/header/header';
import { About } from './components/about/about';
import { Experience } from './components/experience/experience';
import { Projects } from './components/projects/projects';
import { Skills } from './components/skills/skills';
import { Education } from './components/education/education';
import { Achievements } from './components/achievements/achievements';
import { Links } from './components/links/links';
import { Contact } from './components/contact/contact';
import { Footer } from './components/footer/footer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    Hero,
    Header,
    About,
    Experience,
    Projects,
    Skills,
    Education,
    Achievements,
    Links,
    Contact,
    Footer
  ],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {}
