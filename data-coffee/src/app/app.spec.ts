import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
    })
      .compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('keeps the header and footer mounted when opening the demo route', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/');
    fixture.detectChanges();
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    const header = compiled.querySelector('app-site-header');
    const footer = compiled.querySelector('app-site-footer');

    expect(compiled.querySelector('app-announcement-bar')).toBeNull();
    expect(compiled.querySelector('app-hero-section')).toBeTruthy();
    expect(compiled.querySelector('app-stats-band')).toBeTruthy();
    expect(compiled.querySelector('app-department-views')).toBeTruthy();
    expect(compiled.querySelector('app-gateway-visualizer')).toBeTruthy();
    expect(compiled.querySelector('app-platform-bridge')).toBeTruthy();
    expect(compiled.querySelector('app-production-bento')).toBeTruthy();
    expect(compiled.querySelector('app-workspace-model')).toBeTruthy();
    expect(compiled.querySelector('app-how-it-works')).toBeTruthy();
    expect(compiled.querySelector('app-comparison-table')).toBeTruthy();
    expect(compiled.querySelector('app-why-datacoffee')).toBeNull();
    expect(compiled.querySelector('app-agents-workflows')).toBeNull();
    expect(compiled.querySelector('app-model-value')).toBeNull();
    expect(compiled.querySelector('app-product-faq')).toBeNull();
    expect(header).toBeTruthy();
    expect(footer).toBeTruthy();

    await router.navigateByUrl('/demo');
    fixture.detectChanges();
    await fixture.whenStable();

    expect(compiled.querySelector('app-demo-form')).toBeTruthy();
    expect(compiled.querySelector('app-site-header')).toBe(header);
    expect(compiled.querySelector('app-site-footer')).toBe(footer);
  });

  it('renders the new Platform, Models, Developers, and Enterprise routes', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    const compiled = fixture.nativeElement as HTMLElement;

    for (const [url, selector] of [
      ['/platform', 'app-platform-page'],
      ['/models', 'app-models-page'],
      ['/developers', 'app-developers-page'],
      ['/enterprise', 'app-enterprise-page'],
    ]) {
      await router.navigateByUrl(url);
      fixture.detectChanges();
      await fixture.whenStable();
      expect(compiled.querySelector(selector)).toBeTruthy();
    }
  });

  it('shows the Why DataCoffee section on its own route', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/why');
    fixture.detectChanges();
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('app-why-datacoffee')).toBeTruthy();
    expect(compiled.querySelector('app-hero-section')).toBeNull();
  });
});
