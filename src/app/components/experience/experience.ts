import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface ExperienceItem {
  company: string;
  role: string;
  duration: string;
  points: string[];
  client?: string; // optional
  tech?: string;   // optional
}


@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './experience.html',
  styleUrls: ['./experience.css']
})
export class Experience {

  experiences: ExperienceItem[] = [
    {
      company: 'Infosys',
      client: 'Apple',
      role: 'Senior Associate Consultant',
      duration: 'Sep 2024 – Present',
      points: [
        'Leading full-stack and DevOps modernization of an enterprise PLM platform supporting global supplier integrations.',
        'Designed and optimized CI/CD pipelines, improving deployment success rate and production reliability.',
        'Owned infrastructure provisioning, observability, and cloud-native service reliability.',
        'Integrated AI-driven chatbot capabilities into enterprise modules.'
      ],
      tech: 'Java, Spring Boot, AWS, Kubernetes, Docker, Jenkins, Kafka, Splunk, GenAI'
    },
    {
      company: 'Broadridge',
      role: 'Senior Software Engineer',
      duration: 'Jan 2023 – Sep 2024',
      points: [
        'Built and scaled fintech services powering mutual fund disclosure platforms.',
        'Developed RESTful APIs and batch pipelines for high-volume financial workloads.',
        'Migrated legacy services to modern cloud infrastructure, improving scalability and availability.',
        'Worked closely with compliance teams to ensure regulatory correctness.'
      ],
      tech: 'Java, Spring Boot, Angular, AWS, GraphQl, REST APIs, SQL, CI/CD'
    },
    {
      company: 'Fidelity Information Services',
      role: 'Software Engineer',
      duration: 'Jun 2021 – Dec 2022',
      points: [
        'Developed payment and webhook microservices using event-driven architecture.',
        'Implemented JWT security, retry mechanisms, and resiliency patterns.',
        'Designed Kafka-based messaging pipelines for real-time processing.',
        'Automated deployments and monitoring using Jenkins and Kubernetes.'
      ],
      tech: 'Java, Spring Boot, Kafka, DynamoDB, Jenkins, Kubernetes'
    }
  ];
}

