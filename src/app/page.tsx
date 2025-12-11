"use client";
import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  Camera,
  Mic,
  Cpu,
  BadgeDollarSign,
  Database,
  Mail,
  FileClock,
} from 'lucide-react';
import { explainAIUsage, ExplainAIUsageOutput } from '@/ai/flows/explain-ai-usage';

const PrivacySection = ({
  icon: Icon,
  title,
  children,
}: {
  icon: React.ElementType;
  title: string;
  children: React.ReactNode;
}) => (
  <section className="animate-in fade-in slide-in-from-bottom-5 w-full rounded-lg border border-border/50 bg-card p-6 shadow-sm duration-500">
    <div className="mb-4 flex items-center gap-4">
      <div className="rounded-lg border border-primary/20 bg-primary/10 p-3">
        <Icon className="h-6 w-6 text-primary" />
      </div>
      <h2 className="text-2xl font-bold text-foreground">{title}</h2>
    </div>
    <div className="space-y-4 text-base leading-relaxed text-foreground/80">
      {children}
    </div>
  </section>
);


export default function PrivacyPolicyPage() {
  const [aiExplanation, setAiExplanation] = useState<ExplainAIUsageOutput | null>(null);
  const [lastUpdated, setLastUpdated] = useState('');
  const [year, setYear] = useState('');

  useEffect(() => {
    explainAIUsage().then(setAiExplanation);
    const currentDate = new Date();
    setLastUpdated(currentDate.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }));
    setYear(currentDate.getFullYear().toString());
  }, []);

  const sections = [
    {
      icon: ShieldCheck,
      title: 'Our Privacy Commitment',
      content: (
        <>
          <p>
            Welcome to the privacy policy for KidsAI. We are committed to
            protecting the privacy of our youngest users. This policy explains
            our practices in a simple way.
          </p>
          <p>
            <strong>
              We do not collect, store, or share any Personally Identifiable
              Information (PII) from your child.
            </strong>{' '}
            Our practices are designed to fully comply with the Children's
            Online Privacy Protection Act (COPPA) and the General Data
            Protection Regulation (GDPR).
          </p>
        </>
      ),
    },
    {
      icon: Camera,
      title: 'Camera Permission',
      content: (
        <p>
          The KidsAI app requests permission to use the camera. This is used{' '}
          <strong>only</strong> for the real-time object recognition feature.
          The app analyzes what the camera sees to identify objects, but{' '}
          <strong>
            no images or videos are ever recorded, stored on our servers, or
            shared.
          </strong>{' '}
          The camera feed is processed live on your device and is immediately
          discarded after analysis.
        </p>
      ),
    },
    {
      icon: Mic,
      title: 'Microphone Permission',
      content: (
        <p>
          Permission for the microphone is required for the 'Smart Eye' game.
          This allows the game to respond to your child's voice commands.{' '}
          <strong>We do not record any audio.</strong> The microphone input is
          processed in real-time for gameplay and is not stored or transmitted.
        </p>
      ),
    },
    {
      icon: Cpu,
      title: 'Artificial Intelligence (AI) Usage',
      content: (
        <>
          <p>
            For our object recognition feature, KidsAI uses Google's powerful
            Gemini model (via Firebase Vertex AI) to analyze images in
            real-time. Here's what that means for your privacy:
          </p>
          <blockquote className="my-4 border-l-4 border-accent bg-accent/10 p-4 italic text-foreground/90">
            {aiExplanation ? aiExplanation.explanation : 'Loading explanation...'}
          </blockquote>
        </>
      ),
    },
    {
      icon: BadgeDollarSign,
      title: 'Advertising',
      content: (
        <>
          <p>
            KidsAI is a free app and uses Google AdMob to show ads. We have
            taken special care to ensure the advertising experience is safe for
            children:
          </p>
          <ul className="list-disc space-y-2 pl-6">
            <li>All ads are labeled as 'Child-Directed'.</li>
            <li>
              We have <strong>disabled personalized advertising</strong> (also
              known as interest-based or behavioral advertising). This means ads
              are not based on your child's activity.
            </li>
            <li>
              We only show ads that are certified by Google as family-friendly
              and appropriate for all ages.
            </li>
          </ul>
        </>
      ),
    },
    {
      icon: Database,
      title: 'Data Storage',
      content: (
        <p>
          Any data related to gameplay, such as high scores or collected items
          (inventory), is stored <strong>only on your device</strong> (in local
          storage). This data is not sent to our servers and remains private to
          you. If you uninstall the app, this data is permanently deleted.
        </p>
      ),
    },
    {
      icon: FileClock,
      title: 'Changes to This Policy',
      content: (
        <p>
          We may update this privacy policy from time to time to reflect
          changes in our practices or for other operational, legal, or
          regulatory reasons. We recommend you review this policy periodically
          for any changes.
        </p>
      ),
    },
    {
      icon: Mail,
      title: 'Contact Us',
      content: (
        <p>
          We believe in transparent and open communication. If you are a parent
          or guardian and have any questions or concerns about our privacy
          policy, please do not hesitate to contact us at:{' '}
          <a
            href="mailto:kidsai.contact@gmail.com"
            className="font-semibold text-accent hover:underline"
          >
            kidsai.contact@gmail.com
          </a>
          .
        </p>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <header className="py-8 md:py-12">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold text-foreground md:text-5xl">
            KidsAI Privacy Shield
          </h1>
          <p className="mt-4 text-lg text-foreground/70 md:text-xl">
            Your child's privacy is our top priority.
          </p>
          <p className="mt-2 text-sm text-foreground/50">
            Last Updated:{' '}
            {lastUpdated || '...'}
          </p>
        </div>
      </header>

      <main className="container mx-auto px-4 pb-16">
        <div className="mx-auto grid max-w-4xl gap-6">
          {sections.map((section, index) => (
            <div
              key={index}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <PrivacySection icon={section.icon} title={section.title}>
                {section.content}
              </PrivacySection>
            </div>
          ))}
        </div>
      </main>
      <footer className="py-8 text-center text-sm text-foreground/50">
        <div className="container mx-auto px-4">
          <p>&copy; {year || new Date().getFullYear()} KidsAI. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
}
