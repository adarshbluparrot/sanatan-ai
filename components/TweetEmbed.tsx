// Server Component — Tweet from react-tweet must run on the server.
// Import this in server components and pass to client components as children.
import { Tweet } from 'react-tweet';

export default function TweetEmbed({ id }: { id: string }) {
  return (
    <div className="w-full max-w-lg mx-auto [&>div]:mx-auto">
      <Tweet id={id} />
    </div>
  );
}
