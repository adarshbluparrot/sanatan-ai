'use client';

function getShortcode(url: string): string {
  // Extract shortcode from URLs like https://www.instagram.com/p/DYM_D69k9XK/
  const match = url.match(/instagram\.com\/p\/([^/?#]+)/);
  return match ? match[1] : '';
}

export default function InstagramEmbed({ url }: { url: string }) {
  const shortcode = getShortcode(url);

  if (!shortcode) return null;

  return (
    <div className="w-full max-w-lg mx-auto flex justify-center">
      <iframe
        src={`https://www.instagram.com/p/${shortcode}/embed/`}
        width="400"
        height="500"
        frameBorder="0"
        scrolling="no"
        allowTransparency={true}
        style={{
          border: 'none',
          borderRadius: '3px',
          boxShadow: '0 0 1px 0 rgba(0,0,0,0.5), 0 1px 10px 0 rgba(0,0,0,0.15)',
          maxWidth: '100%',
        }}
      />
    </div>
  );
}
