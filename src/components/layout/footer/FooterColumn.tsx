

interface FooterColumnProps {
  title: string;
  links: { label: string; href: string }[];
}

export const FooterColumn = ({ title, links }: FooterColumnProps) => {
  return (
    <div>
      <h4 className="font-bold text-gray-900 dark:text-white mb-6 text-lg">
        {title}
      </h4>
      <ul className="space-y-4">
        {links.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              className="text-gray-500 dark:text-gray-400 hover:text-primary dark:hover:text-primary transition-colors text-sm font-medium"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};
