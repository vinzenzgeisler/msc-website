import { MainLayout } from '@/components/layout/MainLayout';
import {
  HeroSection,
  ClubTeaserSection,
  UpcomingEventsSection,
  NewsSection,
  NewsletterSection,
  SponsorsSection,
} from '@/components/home';
import { WrappedInvite, WrappedTeaser } from '@/features/wrapped-2026';

const Index = () => {
  return (
    <MainLayout>
      <WrappedInvite />
      <HeroSection />
      <WrappedTeaser />
      <ClubTeaserSection />
      <UpcomingEventsSection />
      <NewsSection />
      <NewsletterSection />
      <SponsorsSection />
    </MainLayout>
  );
};

export default Index;
