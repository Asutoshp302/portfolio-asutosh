import {
  Component,
  ElementRef,
  ViewChild,
  AfterViewInit,
  OnDestroy
} from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skills.html',
  styleUrls: ['./skills.css']
})
export class Skills implements AfterViewInit, OnDestroy {

  @ViewChild('slider', { static: false })
  slider!: ElementRef<HTMLDivElement>;

  selectedTech: any = null;

  autoScrollInterval: any = null;
  isPaused = false; // ✅ KEY FIX

  // 🔹 ORIGINAL DATA (single source of truth)
  techStackOriginal = [
    {
      id: 1,
      name: 'Java',
      icon: 'tech/icons8-java-94.png',
      experience: '4.5 Years',
      description: 'Backend microservices, enterprise platforms',
      usedIn: ['Infosys', 'Broadridge', 'Fidelity'],
      tools: ['Spring Boot', 'Kafka', 'REST APIs']
    },
    {
      id: 2,
      name: 'Angular',
      icon: 'tech/angular.svg',
      experience: '3+ Years',
      description: 'Frontend dashboards & SPAs',
      usedIn: ['Broadridge', 'Personal Projects'],
      tools: ['TypeScript', 'RxJS', 'HTML', 'CSS']
    },
    {
      id: 3,
      name: 'Spring Boot',
      icon: 'tech/springboot.svg',
      experience: '4 Years',
      description: 'Scalable REST & event-driven services',
      usedIn: ['Infosys', 'Fidelity'],
      tools: ['JWT', 'Kafka', 'Docker']
    },
    {
      id: 4,
      name: 'JavaScript',
      icon: 'tech/javascript.svg',
      experience: '3 Years',
      description: 'Frontend logic & integrations',
      usedIn: ['Angular Apps'],
      tools: ['ES6', 'Async/Await']
    },
    {
      id: 5,
      name: 'Docker',
      icon: 'tech/docker.svg',
      experience: '3 Years',
      description: 'Containerization & deployment',
      usedIn: ['Fidelity'],
      tools: ['Docker Compose', 'CI/CD']
    },
    {
      id: 6,
      name: 'Kubernetes',
      icon: 'tech/kubernetes.svg',
      experience: '3 Years',
      description: 'Container orchestration',
      usedIn: ['Fidelity','Broadridge'],
      tools: ['Helm', 'K8s']
    },
    {
      id: 7,
      name: 'Mongo DB',
      icon: 'tech/mongodb.svg',
      experience: '3 Years',
      description: 'NoSQL databases',
      usedIn: ['Broadridge'],
      tools: ['Mongo Atlas', 'Spring Boot']
    },
    {
      id: 8,
      name: 'Jenkins',
      icon: 'tech/jenkins.svg',
      experience: '4+ Years',
      description: 'CI/CD automation',
      usedIn: ['Infosys', 'Fidelity'],
      tools: ['Pipelines', 'Groovy']
    },
    {
      id: 9,
      name: 'Node.js',
      icon: 'tech/nodedotjs.svg',
      experience: '2+ Years',
      description: 'Backend APIs',
      usedIn: ['Broadridge'],
      tools: ['Express', 'JWT']
    },
    {
      id: 10,
      name: 'Python',
      icon: 'tech/python.svg',
      experience: '2+ Years',
      description: 'Automation & scripting',
      usedIn: ['Fidelity'],
      tools: ['APIs', 'Scripts']
    },
    {
      id: 11,
      name: 'OWASP',
      icon: 'tech/owasp.svg',
      experience: '3+ Years',
      description: 'Application security',
      usedIn: ['Fidelity'],
      tools: ['Audits', 'JWT']
    },
    {
      id: 12,
      name: 'Microservices',
      icon: 'tech/icons8-microservice-60.png',
      experience: '4.5 Years',
      description: 'Distributed systems',
      usedIn: ['Fidelity'],
      tools: ['Kafka', 'Spring Boot']
    },
    {
      id: 13,
      name: 'AWS',
      icon: 'tech/icons8-aws-logo-48.png',
      experience: '4 Years',
      description: 'Cloud services',
      usedIn: ['Infosys', 'Fidelity'],
      tools: ['EC2', 'S3', 'Lambda']
    }
  ];

  // 🔁 DUPLICATED FOR INFINITE LOOP (VIEW ONLY)
  techStack = [...this.techStackOriginal, ...this.techStackOriginal];

  ngAfterViewInit() {
    this.startAutoScroll();
  }

  // ✅ SINGLE INTERVAL, SAFE LOOP
  startAutoScroll() {
    if (this.autoScrollInterval) return;

    this.autoScrollInterval = setInterval(() => {
      if (this.isPaused) return;

      const el = this.slider.nativeElement;
      el.scrollLeft += 1;

      if (el.scrollLeft >= el.scrollWidth / 2) {
        el.scrollLeft = 0;
      }
    }, 20);
  }

  pauseAutoScroll() {
    this.isPaused = true;
  }

  resumeAutoScroll() {
    this.isPaused = false;
  }

  scrollLeft() {
    const el = this.slider.nativeElement;
    el.scrollLeft -= 200;
  }

  scrollRight() {
    const el = this.slider.nativeElement;
    el.scrollLeft += 200;
  }

  openModal(tech: any) {
    this.selectedTech = this.techStackOriginal.find(t => t.id === tech.id);
    this.pauseAutoScroll();
  }

  closeModal() {
    this.selectedTech = null;
    this.resumeAutoScroll();
  }

  ngOnDestroy() {
    clearInterval(this.autoScrollInterval);
  }
}
