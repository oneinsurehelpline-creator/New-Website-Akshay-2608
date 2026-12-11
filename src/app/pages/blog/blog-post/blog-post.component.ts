import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { AfterViewInit, ChangeDetectorRef, Component, ElementRef, HostListener, OnDestroy, PLATFORM_ID, ViewChild, inject } from '@angular/core';
import { Meta } from '@angular/platform-browser';
import { ActivatedRoute } from '@angular/router';
import { BLOG_POSTS, BlogBlock, BlogPost, findPost } from '../blog.data';
import { observeReveal } from '../reveal';

interface Seg { text: string; path?: string; }
const SITE = 'https://www.oneinsure.com';

@Component({
  selector: 'app-blog-post',
  templateUrl: './blog-post.component.html',
  styleUrls: ['../blog.scss'],
})
export class BlogPostComponent implements AfterViewInit, OnDestroy {
  private doc = inject(DOCUMENT);
  private meta = inject(Meta);
  post: BlogPost = findPost(inject(ActivatedRoute).snapshot.data['slug'])!;

  private cdr = inject(ChangeDetectorRef);
  private host = inject(ElementRef<HTMLElement>);
  private io?: IntersectionObserver;
  private isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  @ViewChild('track') private track?: ElementRef<HTMLElement>;

  /** Related Blogs carousel: every other post, newest first. */
  others: BlogPost[] = BLOG_POSTS
    .filter(p => p.slug !== this.post.slug)
    .sort((a, b) => b.datePublished.localeCompare(a.datePublished));
  canScroll = false;
  activeDot = 0;

  ngAfterViewInit(): void {
    if (this.isBrowser) { this.io = observeReveal(this.host.nativeElement); setTimeout(() => this.measure()); }
  }

  /** Arrows and dots only show when the cards overflow the row. */
  @HostListener('window:resize')
  measure(): void {
    const el = this.track?.nativeElement;
    if (!el) return;
    const can = el.scrollWidth > el.clientWidth + 2;
    if (can !== this.canScroll) { this.canScroll = can; this.cdr.markForCheck(); }
  }

  private step(): number {
    const first = this.track?.nativeElement.firstElementChild as HTMLElement | null;
    return first ? first.offsetWidth + 24 : 0;
  }
  slide(dir: number): void {
    this.track?.nativeElement.scrollBy({ left: dir * this.step(), behavior: 'smooth' });
  }
  goTo(i: number): void {
    this.track?.nativeElement.scrollTo({ left: i * this.step(), behavior: 'smooth' });
  }
  onScroll(): void {
    const s = this.step();
    if (s) this.activeDot = Math.min(this.others.length - 1, Math.round(this.track!.nativeElement.scrollLeft / s));
  }

  /** FAQ accordion: first question open by default, one open at a time. */
  openFaq: number | null = 0;
  toggleFaq(i: number): void {
    this.openFaq = this.openFaq === i ? null : i;
  }

  constructor() {
    this.setSchema();
    if (this.post.image) {
      this.meta.updateTag({ property: 'og:image', content: SITE + this.post.image });
      this.meta.updateTag({ property: 'og:type', content: 'article' });
    }
  }

  /** Splits "text [anchor](/path) text" into plain and link segments (no innerHTML needed). */
  segs(text: string): Seg[] {
    const out: Seg[] = [];
    const re = /\[([^\]]+)\]\((\/[^)\s]*)\)/g;
    let last = 0;
    let m: RegExpExecArray | null;
    while ((m = re.exec(text))) {
      if (m.index > last) out.push({ text: text.slice(last, m.index) });
      out.push({ text: m[1], path: m[2] });
      last = re.lastIndex;
    }
    if (last < text.length) out.push({ text: text.slice(last) });
    return out;
  }

  /** Article + FAQPage JSON-LD (separate from SeoService's breadcrumb block). */
  private setSchema(): void {
    const p = this.post;
    const url = `${SITE}/blog/${p.slug}`;
    const article: Record<string, unknown> = {
      '@type': 'Article',
      headline: p.title,
      description: p.metaDescription,
      mainEntityOfPage: url,
      datePublished: p.datePublished,
      dateModified: p.dateModified ?? p.datePublished,
      author: { '@type': 'Organization', name: p.author ?? 'OneInsure Team' },
      publisher: { '@id': `${SITE}/#organization` }
    };
    if (p.image) article['image'] = SITE + p.image;
    const graph: object[] = [article];
    if (p.faqs?.length) {
      graph.push({
        '@type': 'FAQPage',
        mainEntity: p.faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } }))
      });
    }
    const el = this.doc.createElement('script');
    el.setAttribute('type', 'application/ld+json');
    el.setAttribute('data-blog-ld', '');
    el.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
    this.doc.head.appendChild(el);
  }

  ngOnDestroy(): void {
    this.io?.disconnect();
    this.doc.head.querySelectorAll('script[data-blog-ld]').forEach(n => n.remove());
    this.meta.removeTag('property="og:image"');
    this.meta.updateTag({ property: 'og:type', content: 'website' });
  }

  trackIdx = (i: number) => i;
  asList(b: BlogBlock) { return b as { type: 'ul' | 'ol'; items: string[] }; }
  asText(b: BlogBlock) { return b as { type: string; text: string }; }
  asImg(b: BlogBlock) { return b as { type: 'img'; src: string; alt: string; caption?: string }; }
}
