
export default function SocialLinks() {
  const links = [
    {
      symbol: 'GH',
      url: 'https://github.com/jayasonica',
      label: 'GitHub'
    },
    {
      symbol: 'in',
      url: 'https://www.linkedin.com/in/jaya-sonica-s-766154334',
      label: 'LinkedIn'
    },
    {
      symbol: '@',
      url: 'mailto:veenajayasonica@gmail.com',
      label: 'Email'
    }
  ];

  return (
    <div className="social-links">
      {links.map(({ symbol, url, label }) => (
        <a
          key={label}
          href={url}
          target={label === 'Email' ? '_self' : '_blank'}
          rel="noreferrer"
          aria-label={label}
          title={label}
        >
          {symbol}
        </a>
      ))}
    </div>
  );
}
