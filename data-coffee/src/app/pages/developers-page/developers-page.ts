import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DEVELOPER_ENDPOINTS, DEVELOPER_GUIDES } from '../../content/developers';
import { CodeTabs } from '../../components/ui/code-tabs/code-tabs';
import { SectionHeader } from '../../components/ui/section-header/section-header';
import { ClosingCta } from '../../components/sections/closing-cta/closing-cta';

@Component({
  imports: [RouterLink, CodeTabs, SectionHeader, ClosingCta],
  selector: 'app-developers-page',
  templateUrl: './developers-page.html',
  styleUrl: './developers-page.css',
})
export class DevelopersPage {
  protected readonly guides = DEVELOPER_GUIDES;
  protected readonly endpoints = DEVELOPER_ENDPOINTS;
}
