import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  CalendarCheck,
  Check,
  Heart,
  PawPrint,
  ShieldCheck,
} from "lucide-react";

import { getAdoptionPets } from "../../services/petService";
import { getAccommodations } from "../../services/accommodationService";

import Wave from "../../components/common/Wave";
import heroPets from "../../assets/img/catWdog.jpeg";
import dogBye from"../../assets/img/dogAbout.jpeg";
import ShapedImage from "../../components/common/ShapedImage";

const storyChecklist = [
  "Vetted & loving adoption matching",
  "Verified pet-friendly hotels, villas & farms",
  "Digital health & vaccination reminders",
];

const trustCards = [
  {
    title: "Compassion First",
    text: "Every shelter pet deserves a safe, verified forever home. We help meaningful connections become lifelong bonds.",
    icon: Heart,
  },
  {
    title: "Stress-Free Care",
    text: "Keep vaccines, vet visits, and pet profiles organized in one tap, with more time for the moments that matter.",
    icon: CalendarCheck,
  },
  {
    title: "Verified Stays",
    text: "Transparent rules and pet-welcoming hotels, villas, and farms across Egypt. Great escapes, together.",
    icon: ShieldCheck,
  },
];

function AboutPage() {
  const [pets, setPets] = useState([]);
  const [petsLoaded, setPetsLoaded] = useState(false);
  const [accommodationCount, setAccommodationCount] = useState(null);

  useEffect(() => {
    const loadPets = async () => {
      try {
        const response = await getAdoptionPets();
        setPets(Array.isArray(response.data) ? response.data : []);
        setPetsLoaded(true);
      } catch {
        setPetsLoaded(false);
      }
    };

    const loadAccommodations = async () => {
      try {
        const response = await getAccommodations();
        setAccommodationCount(response.count ?? response.data?.length ?? 0);
      } catch {
        setAccommodationCount(null);
      }
    };

    loadPets();
    loadAccommodations();
  }, []);

  const storyDog = pets.find((pet) => pet.Species === "Dog" && pet.ImageURL);

  const stats = [
    {
      label: "Pets Waiting for a Home",
      value: petsLoaded ? pets.length : null,
    },
    {
      label: "Dogs Ready to Adopt",
      value: petsLoaded ? pets.filter((p) => p.Species === "Dog").length : null,
    },
    {
      label: "Cats Ready to Adopt",
      value: petsLoaded ? pets.filter((p) => p.Species === "Cat").length : null,
    },
    { label: "Pet-Friendly Stays", value: accommodationCount },
  ];

  return (
    <div className="bg-page text-text-body">
      <section className="bg-section">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 pb-6 pt-14 sm:px-8 lg:grid-cols-2 lg:pt-16">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-line/60 bg-page px-3 py-1.5 text-xs font-semibold text-text-title">
              <PawPrint size={13} /> A Community With a Heart for Pets
            </span>

            <h1 className="mt-6 text-4xl font-bold leading-[1.1] text-text-heading sm:text-5xl lg:text-6xl">
              Everything Your Pet Needs, All in One Place
            </h1>

            <p className="mt-6 max-w-lg text-base leading-7 sm:text-lg">
              From a first hello to a lifetime of love. We connect families in
              Egypt with rescued pets, trusted stays, and simpler everyday care.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/adoption"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-brand-contrast shadow-sm transition hover:bg-brand-hover"
              >
                Explore Adoption <ArrowRight size={16} />
              </Link>
              <Link
                to="/accommodation"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-line/60 bg-page px-6 py-3 text-sm font-semibold text-text-heading shadow-sm transition hover:bg-surface"
              >
                Book a Stay <ArrowRight size={16} />
              </Link>
            </div>

            <p className="mt-6 flex items-center gap-2 text-xs sm:text-sm">
              <Heart size={15} /> Made with love in Cairo, for every little paw.
            </p>
          </div>

          <ShapedImage
            src={heroPets}
            alt="A golden retriever with a cat on its head"
            radius="3.5rem"
            imageRadius="2.25rem"
            padding="8%"
            maxWidth={480}
            bg="surface"
            fit="cover"
          >
            <Heart
              size={30}
              className="absolute -right-3 -top-4 hidden text-text-muted lg:block"
              aria-hidden="true"
            />
          </ShapedImage>
        </div>

        <Wave className="text-page" />
      </section>

      <section className="px-4 pb-10 pt-10 sm:px-8">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <ShapedImage
            src={dogBye}
            alt="A friendly dog"
            radius="3rem 2rem 6rem 2rem"
            imageRadius="2rem 1.25rem 4.5rem 1.25rem"
            padding="7%"
            aspect="4 / 5"
            maxWidth={448}
            bg="section"
            fit="cover"
          />

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-text-secondary">
              Our Story
            </p>
            <h2 className="mt-4 text-3xl font-bold leading-tight text-text-heading sm:text-4xl">
              Dedicated to the Well-Being of Your Beloved Pets
            </h2>
            <p className="mt-5 text-base leading-7">
              PawPop began in Cairo with a simple belief: life with a pet should
              be full of joy, not complications.
            </p>
            <p className="mt-4 text-base leading-7">
              We bring adoption, everyday care, and pet-friendly travel
              together, so you can spend less time searching and more time
              making memories with your best friend.
            </p>

            <ul className="mt-6 space-y-3 text-sm font-medium text-text-heading">
              {storyChecklist.map((text) => (
                <li key={text} className="flex items-center gap-3">
                  <Check size={16} className="shrink-0" /> {text}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Wave className="text-section" />

      <section className="bg-section px-4 pb-20 pt-6 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-text-secondary">
              What we stand for
            </p>
            <h2 className="mt-4 text-3xl font-bold text-text-heading sm:text-4xl">
              Built for Pet Lovers, Designed for Trust
            </h2>
            <p className="mt-3 text-sm sm:text-base">
              A little less worry. A lot more tail wags.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {trustCards.map((card) => {
              const Icon = card.icon;
              return (
                <article
                  key={card.title}
                  className="rounded-2xl border border-line/40 bg-page p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-section text-text-heading">
                    <Icon size={20} />
                  </span>
                  <h3 className="mt-5 text-xl font-semibold text-text-heading">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6">{card.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-4 py-14 sm:px-8">
        <div className="mx-auto max-w-6xl space-y-6">
          <div className="grid grid-cols-2 gap-y-8 rounded-3xl bg-brand px-6 py-10 text-center text-brand-contrast lg:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="text-4xl font-medium">
                  {stat.value === null ? "–" : stat.value}
                </p>
                <p className="mt-2 text-xs sm:text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-8 rounded-3xl bg-brand px-6 py-10 text-brand-contrast sm:px-10 md:flex-row md:items-center md:justify-between transition duration-300 ease-in-out hover:scale-102 hover:shadow-2xl">
            <div className="max-w-xl">
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider">
                <PawPrint size={13} /> For the love of paws
              </p>
              <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">
                Ready to Find Your New Best Friend?
              </h2>
              <p className="mt-4 text-sm sm:text-base">
                A little love can change two lives. Your next chapter starts
                here.
              </p>
            </div>

            <Link
              to="/adoption"
              className="inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-full bg-page px-6 py-3 text-sm font-semibold text-text-heading shadow-sm transition hover:bg-surface md:self-auto"
            >
              Browse Available Pets <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default AboutPage;
