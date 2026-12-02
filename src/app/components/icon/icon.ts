import { Component, input } from '@angular/core';

export type IconName =
  | 'menu'
  | 'close'
  | 'sun'
  | 'moon'
  | 'download'
  | 'check'
  | 'arrow-up-right'
  | 'arrow-right'
  | 'alert'
  | 'mail'
  | 'phone'
  | 'pin'
  | 'copy'
  | 'send'
  | 'spinner'
  | 'person'
  | 'graduation'
  | 'globe'
  | 'grid'
  | 'briefcase'
  | 'folder'
  | 'github'
  | 'linkedin'
  | 'angular'
  | 'typescript'
  | 'javascript'
  | 'git'
  | 'html'
  | 'scss'
  | 'rest'
  | 'nest'
  | 'express'
  | 'node'
  | 'mysql'
  | 'postgres'
  | 'docker'
  | 'ionic'
  | 'capacitor'
  | 'vue'
  | 'react'
  | 'nuxt'
  | 'socket'
  | 'cpp'
  | 'python'
  | 'php'
  | 'sqlite'
  | 'mongodb'
  | 'redis'
  | 'graphql'
  | 'linux'
  | 'uml'
  | 'agile'
  | 'rxjs'
  | 'rabbitmq'
  | 'keycloak'
  | 'testing'
  | 'cloud';

@Component({
  selector: 'app-icon',
  templateUrl: './icon.html',
  styleUrl: './icon.scss',
})
export class Icon {
  readonly name = input.required<IconName>();
}
