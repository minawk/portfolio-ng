import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';
import { Icon } from '../../components/icon/icon';

interface PersonalProject {
  title: string;
  description: string;
  href: string;
  image: string;
  width: number;
  height: number;
  /** Part of the screenshot kept in the crop, as a CSS object-position. */
  focus: string;
}

@Component({
  imports: [Icon, NgOptimizedImage],
  selector: 'app-projects',
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class Projects {
  protected readonly personalProjects: readonly PersonalProject[] = [
    {
      title: 'PDF Viewer NG',
      description: $localize`:@@projectPdfViewerDescription:Visionneuse PDF accessible pour Angular, basée sur les signals et publiée sur npm.`,
      href: 'https://minawk.github.io/pdf-viewer-ng/',
      image: 'projects/pdf-viewer-ng.webp',
      width: 960,
      height: 470,
      focus: 'center top',
    },
    {
      title: 'Gantt RO',
      description: $localize`:@@projectGanttDescription:Diagramme de Gantt calculé à partir des tâches et de leurs dépendances : dates au plus tôt et au plus tard, marges et chemin critique.`,
      href: 'https://gantt-ro.netlify.app',
      image: 'projects/gantt-ro.webp',
      width: 960,
      height: 470,
      focus: 'left top',
    },
    {
      title: 'Affectation RO',
      description: $localize`:@@projectAssignmentDescription:Résolution pas à pas du problème d'affectation par la méthode hongroise, en minimisation comme en maximisation.`,
      href: 'https://affectation-ro.minawk.dev/',
      image: 'projects/affectation-ro.webp',
      width: 960,
      height: 482,
      focus: 'left top',
    },
    {
      title: 'Simple Class Diagram',
      description: $localize`:@@projectClassDiagramDescription:Éditeur de diagrammes de classes UML dans le navigateur : classes, interfaces, relations, sauvegarde et import.`,
      href: 'https://class-diagram.netlify.app',
      image: 'projects/class-diagram.webp',
      width: 960,
      height: 464,
      focus: '30% 25%',
    },
  ];
}
