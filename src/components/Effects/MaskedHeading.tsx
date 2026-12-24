import { motion } from 'framer-motion';

interface MaskedHeadingProps {
  children: React.ReactNode;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  delay?: number;
}

export function MaskedHeading({
  children,
  as = 'h1',
  className = '',
  delay = 0,
}: MaskedHeadingProps) {
  const Tag = motion[as];

  return (
    <div className="overflow-hidden">
      <Tag
        initial={{ y: '100%', opacity: 0 }}
        animate={{ y: '0%', opacity: 1 }}
        transition={{
          duration: 0.48,
          delay,
          ease: [0.22, 1, 0.36, 1],
        }}
        className={className}
      >
        {children}
      </Tag>
    </div>
  );
}
