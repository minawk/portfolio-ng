import { Component } from '@angular/core';
import { Icon, type IconName } from '../../components/icon/icon';

interface Skill {
  name: string;
  icon: IconName;
}

interface SkillGroup {
  title: string;
  /** Mastery from 1 to 5, shown as a decorative meter next to the title. */
  level: number;
  skills: readonly Skill[];
}

@Component({
  imports: [Icon],
  selector: 'app-skills',
  templateUrl: './skills.html',
  styleUrl: './skills.scss',
})
export class Skills {
  protected readonly maxLevel = [1, 2, 3, 4, 5] as const;
  /** Groups at or above this level are shown with icons; the others as plain text. */
  protected readonly featuredLevel = 4;

  protected readonly groups: readonly SkillGroup[] = [
    {
      title: $localize`:@@skillsExpert:Expert`,
      level: 5,
      skills: [
        { name: 'Angular', icon: 'angular' },
        { name: 'TypeScript', icon: 'typescript' },
        { name: 'JavaScript', icon: 'javascript' },
        { name: 'RxJS', icon: 'rxjs' },
        { name: 'HTML', icon: 'html' },
        { name: 'SCSS', icon: 'scss' },
        { name: 'MySQL', icon: 'mysql' },
        { name: 'REST API', icon: 'rest' },
        { name: 'Git', icon: 'git' },
      ],
    },
    {
      title: $localize`:@@skillsAdvanced:Avancé`,
      level: 4,
      skills: [
        { name: 'Node.js', icon: 'node' },
        { name: 'Nest.js', icon: 'nest' },
        { name: 'Express', icon: 'express' },
        { name: 'Vue.js', icon: 'vue' },
        { name: 'Nuxt.js', icon: 'nuxt' },
        { name: 'Ionic', icon: 'ionic' },
        { name: 'Capacitor', icon: 'capacitor' },
        { name: 'Socket.io', icon: 'socket' },
        { name: 'RabbitMQ', icon: 'rabbitmq' },
        { name: 'Keycloak', icon: 'keycloak' },
        { name: 'PostgreSQL', icon: 'postgres' },
        { name: 'Docker', icon: 'docker' },
        { name: 'AWS S3', icon: 'cloud' },
        { name: 'Jest', icon: 'testing' },
        { name: 'Linux', icon: 'linux' },
        { name: 'UML', icon: 'uml' },
        { name: 'Agile', icon: 'agile' },
      ],
    },
    {
      title: $localize`:@@skillsIntermediate:Intermédiaire`,
      level: 3,
      skills: [{ name: 'React', icon: 'react' }],
    },
    {
      title: $localize`:@@skillsBasics:Notions`,
      level: 2,
      skills: [
        { name: 'Python', icon: 'python' },
        { name: 'PHP', icon: 'php' },
        { name: 'Redis', icon: 'redis' },
      ],
    },
    {
      title: $localize`:@@skillsExploring:Exploration et académique`,
      level: 1,
      skills: [
        { name: 'C++', icon: 'cpp' },
        { name: 'SQLite', icon: 'sqlite' },
        { name: 'MongoDB', icon: 'mongodb' },
        { name: 'GraphQL', icon: 'graphql' },
      ],
    },
  ];
}
