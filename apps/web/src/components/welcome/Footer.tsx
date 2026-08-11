import { SITE_NAME } from '@/lib/constants';

export default function Footer() {
  return (
    <footer className="border-t border-border py-8 text-center text-sm text-text-secondary">
      © 2026 {SITE_NAME}
    </footer>
  );
}
