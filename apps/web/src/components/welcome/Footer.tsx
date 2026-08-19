import { SITE_NAME } from '@/lib/constants';

export default function Footer() {
  return (
    <footer className="border-t border-border py-8 text-center text-sm text-text-secondary">
      <p>© 2026 {SITE_NAME}</p>
      <a
        href="https://beian.miit.gov.cn/"
        target="_blank"
        rel="noopener noreferrer"
        className="mt-2 inline-block transition-colors hover:text-text-primary"
      >
        浙ICP备2026066643号
      </a>
    </footer>
  );
}
