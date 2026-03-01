import Image from "next/image";
import Link from "next/link";

const steps = [
  {
    number: 1,
    title: "Upload PDF",
    description: "Add your book file",
  },
  {
    number: 2,
    title: "AI Processing",
    description: "We analyze the content",
  },
  {
    number: 3,
    title: "Voice Chat",
    description: "Discuss with AI",
  },
];

const HeroSection = () => {
  return (
    <section className="library-hero-card wrapper pt-28 mb-10 md:mb-16">
      <div className="library-hero-content">
        {/* Left: Heading + Description + CTA */}
        <div className="library-hero-text">
          <h1 className="library-hero-title">Your Library</h1>
          <p className="library-hero-description">
            Convert your books into interactive AI conversations.
            <br />
            Listen, learn, and discuss your favorite reads.
          </p>
          <Link href="/books/new" className="library-cta-primary">
            <span className="text-xl leading-none">+</span> Add new book
          </Link>
        </div>

        {/* Center: Illustration (mobile) */}
        <div className="library-hero-illustration">
          <Image
            src="/assets/hero-illustration.png"
            alt="Vintage books and globe"
            width={350}
            height={280}
            className="object-contain"
            priority
          />
        </div>

        {/* Center: Illustration (desktop) */}
        <div className="library-hero-illustration-desktop">
          <Image
            src="/assets/hero-illustration.png"
            alt="Vintage books and globe"
            width={450}
            height={350}
            className="object-contain"
            priority
          />
        </div>

        {/* Right: Steps Card */}
        <div className="hidden lg:block z-10">
          <div className="library-steps-card">
            <div className="flex flex-col gap-5">
              {steps.map(({ number, title, description }) => (
                <div key={number} className="library-step-item">
                  <span className="library-step-number">{number}</span>
                  <div>
                    <p className="library-step-title">{title}</p>
                    <p className="library-step-description">{description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
