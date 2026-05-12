import { getTranslations } from 'next-intl/server';
import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';
import GallerySection from '@/components/GallerySection';
import TweetEmbed from '@/components/TweetEmbed';

export default async function GalleryPage() {
  const t = await getTranslations('Gallery');

  return (
    <main className="min-h-screen bg-bg">
      <NavBar />
      <div className="pt-24" />
      <GallerySection featuredTweet={<TweetEmbed id="2053856171468165438" />} />
      <Footer />
    </main>
  );
}
