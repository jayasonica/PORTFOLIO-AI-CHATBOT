import { motion } from 'framer-motion';

export default function BlurText({
  text,
  as: Tag = 'h1',
  className = '',
  delay = 0,
  stepDelay = 0.045,
  inView = false
}) {
  const words = text.split(' ');

  const containerProps = inView
    ? {
        initial: 'hidden',
        whileInView: 'visible',
        viewport: { once: true, amount: 0.25 }
      }
    : {
        initial: 'hidden',
        animate: 'visible'
      };

  return (
    <Tag className={`blur-text ${className}`}>
      <motion.span
        className="blur-text-inner"
        variants={{
          hidden: {},
          visible: {
            transition: {
              delayChildren: delay,
              staggerChildren: stepDelay
            }
          }
        }}
        {...containerProps}
      >
        {words.map((word, idx) => (
          <motion.span
            key={`${word}-${idx}`}
            className="blur-text-word"
            variants={{
              hidden: { opacity: 0, y: 12, filter: 'blur(8px)' },
              visible: {
                opacity: 1,
                y: 0,
                filter: 'blur(0px)',
                transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] }
              }
            }}
          >
            {word}
            {idx < words.length - 1 ? '\u00A0' : ''}
          </motion.span>
        ))}
      </motion.span>
    </Tag>
  );
}
