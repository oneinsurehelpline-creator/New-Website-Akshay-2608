import { isPlatformBrowser } from '@angular/common';
import { AfterViewInit, Component, ElementRef, OnDestroy, PLATFORM_ID, inject } from '@angular/core';
import { BLOG_POSTS } from './blog.data';
import { observeReveal } from './reveal';

@Component({
  selector: 'app-blog-list',
  templateUrl: './blog-list.component.html',
  styleUrls: ['./blog.scss'],
})
export class BlogListComponent implements AfterViewInit, OnDestroy {
  posts = [...BLOG_POSTS].sort((a, b) => b.datePublished.localeCompare(a.datePublished));
  private host = inject(ElementRef<HTMLElement>);
  private isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private io?: IntersectionObserver;

  ngAfterViewInit(): void {
    if (this.isBrowser) this.io = observeReveal(this.host.nativeElement);
  }
  ngOnDestroy(): void { this.io?.disconnect(); }
}
