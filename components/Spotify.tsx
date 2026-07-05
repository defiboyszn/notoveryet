// components/SpotifyEmbed.jsx
export default function Spotify({
    type = 'playlist',   // 'track' | 'album' | 'playlist' | 'artist' | 'episode' | 'show'
    id,
    height = 352,
    theme = '0',          // '0' = dark, '1' = light
  }: {
    type: 'track' | 'album' | 'playlist' | 'artist' | 'episode' | 'show';
    id: string;
    height: number;
    theme: '0' | '1';
  }) {
    return (
      <iframe
        style={{ borderRadius: '12px' }}
        src={`https://open.spotify.com/embed/${type}/${id}?utm_source=generator&theme=${theme}`}
        width="100%"
        height={height}
        frameBorder={0}
        allowFullScreen
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        loading="lazy"
      />
    );
  }