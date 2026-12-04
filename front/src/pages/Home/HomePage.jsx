import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Check,
  Heart,
  Home as HomeIcon,
  PawPrint,
} from "lucide-react";

import { getAdoptionPets } from "../../services/petService";
import { getErrorMessage } from "../../services/api";

import PetCard from "../../components/pets/PetCard";
import CtaBanner from "../../components/common/CtaBanner";
import PopOutCircle from "../../components/common/PopOutCircle";
import catCutout from "../../assets/img/cute_cat.png";
import PopOutTriangle from "../../components/common/PopOutTriangle";
import dogCutout from "../../assets/img/dog_cutout.png";
import catpop from "../../assets/img/cat22.png";

const solutions = [
  {
    title: "Adoption & Pet Matching",
    text: "Meet dogs and cats waiting for a loving home, filtered to fit your life.",
    icon: Heart,
    to: "/adoption",
  },
  {
    title: "My Pets",
    text: "Keep profiles, vaccinations, vet visits and medication reminders in one place.",
    icon: PawPrint,
    to: "/my-pets",
  },
  {
    title: "Pet Accommodation",
    text: "Book stays that truly welcome your pet, with rules you can read upfront.",
    icon: HomeIcon,
    to: "/accommodation",
  },
];

const checklist = [
  "Care for every stage of their life",
  "A home for every paw pal",
  "Everyday essentials, all in one place",
];

function HomePage() {
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadPets = async () => {
      try {
        const response = await getAdoptionPets();
        setPets(Array.isArray(response.data) ? response.data : []);
      } catch (err) {
        setError(getErrorMessage(err, "Could not load pets right now."));
      } finally {
        setLoading(false);
      }
    };
    loadPets();
  }, []);

  const scrollToSolutions = () => {
    document
      .getElementById("solutions")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  const latestPets = [...pets]
    .sort((a, b) => new Date(b.CreatedAt) - new Date(a.CreatedAt))
    .slice(0, 3);

  return (
    <div className="bg-page text-text-body">
      <section className="relative flex min-h-[520px] items-center justify-center overflow-hidden px-4 py-20 lg:min-h-[560px]">
        <PopOutTriangle
          side="left"
          src={catCutout}
          alt="A fluffy cat"
          width={340}
          color="line"
          className="absolute -left-12 bottom-0 z-[1] hidden xl:block"
        />

        <PopOutTriangle
          side="right"
          src={dogCutout}
          alt="A happy dog"
          width={380}
          color="surface"
          imageScale={120}
          imageY={-56}
          className="absolute -right-16 bottom-0 z-[1] hidden xl:block"
        />

        <PawPrint
          size={26}
          className="absolute left-[24%] top-[62%] hidden -rotate-12 text-edge xl:block"
        />
        <PawPrint
          size={26}
          className="absolute right-[26%] top-[72%] hidden rotate-12 text-edge xl:block"
        />

        <div className="relative z-10 max-w-xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-sand px-4 py-2 text-xs font-semibold uppercase tracking-wider text-brand">
            <PawPrint size={14} /> Pet care with love
          </span>

          <h1 className="mt-6 font-serif text-5xl font-bold leading-[1.1] text-text-heading sm:text-6xl lg:text-7xl">
            Best Pals for <br />
            Your <span className="italic text-text-title">Paw Pals</span>
          </h1>

          <p className="mt-6 text-base leading-8 sm:text-lg">
            A little love. A lot of care. One happy place for the health,
            happiness, and well-being of your beloved furry companions.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              to="/adoption"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand px-7 py-3.5 text-sm font-medium text-brand-contrast shadow-md transition hover:bg-brand-hover sm:w-auto"
            >
              Find a Pet <ArrowRight size={16} />
            </Link>
            <button
              type="button"
              onClick={scrollToSolutions}
              className="w-full rounded-full bg-sand px-7 py-3.5 text-sm font-medium text-text-heading shadow-sm transition hover:bg-section sm:w-auto"
            >
              Explore Services
            </button>
          </div>

          <p className="mt-8 flex items-center justify-center gap-2 text-sm">
            <Heart size={16} /> A community with a heart for pets
          </p>
        </div>
      </section>

      <section
        id="solutions"
        className="scroll-mt-4 bg-section px-4 py-20 sm:px-8 lg:px-16"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-xl text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-brand">
              What we offer
            </p>
            <h2 className="mt-4 text-3xl font-medium text-text-heading sm:text-4xl">
              Our Pet Care Solutions
            </h2>
            <p className="mt-4 text-base leading-7">
              A little help for every part of their life. Thoughtful care for
              your favorite companion.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
            {solutions.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="rounded-xl bg-white p-6 shadow-sm transition duration-300 ease-in-out hover:scale-105 hover:shadow-xl"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-sand text-brand">
                    <Icon size={20} />
                  </span>
                  <h3 className="mt-6 text-lg font-semibold text-text-heading">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6">{item.text}</p>
                  <Link
                    to={item.to}
                    className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-text-heading hover:underline"
                  >
                    Explore <ArrowRight size={14} />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-8 lg:px-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <PopOutCircle
            src={catpop}
            alt="A fluffy cat"
            size={390}
            catScale={130}
          />

          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-brand">
              Welcome to PawPop
            </p>
            <h2 className="mt-4 text-3xl font-medium leading-tight text-text-heading sm:text-4xl">
              Dedicated to the Well-Being of Your Beloved Pets
            </h2>
            <p className="mt-5 text-base leading-8">
              They're more than pets. They're family. From meeting your new best
              friend to keeping track of their everyday care, PawPop brings your
              pet's world together in one loving place.
            </p>
            <p className="mt-4 text-base leading-8">
              Book cozy pet-friendly stays and make room for more happy moments
              together.
            </p>

            <ul className="mt-6 space-y-2 text-sm">
              {checklist.map((text) => (
                <li key={text} className="flex items-center gap-3">
                  <Check size={16} /> {text}
                </li>
              ))}
            </ul>

            <Link
              to="/my-pets"
              className="bg-white mt-8 inline-flex items-center gap-2 rounded-full border border-edge px-6 py-3 text-sm font-medium text-text-heading shadow-xl transition duration-300 ease-in-out hover:scale-105 hover:shadow-2xl hover:bg-section"
            >
              Meet your pet's care space <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-surface px-4 py-16 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h2 className="text-3xl font-medium text-text-heading sm:text-4xl">
                Little Paws
              </h2>
              <p className="mt-2 text-sm sm:text-base">
                Meet the pets waiting for a place in your heart.
              </p>
            </div>
            <Link
              to="/adoption"
              className="inline-flex items-center gap-2 self-start rounded-full bg-white px-5 py-2.5 text-sm font-medium text-text-heading shadow-sm transition hover:bg-section"
            >
              See all pets <ArrowRight size={16} />
            </Link>
          </div>

          <div className="mt-8">
            {loading ? (
              <div className="flex flex-col items-center py-16">
                <div className="flex gap-2">
                  <span className="h-2.5 w-2.5 animate-bounce rounded-full bg-brand" />
                  <span className="h-2.5 w-2.5 animate-bounce rounded-full bg-brand [animation-delay:200ms]" />
                  <span className="h-2.5 w-2.5 animate-bounce rounded-full bg-brand [animation-delay:400ms]" />
                </div>
                <p className="mt-4 text-sm">Finding lovely pets...</p>
              </div>
            ) : error ? (
              <p className="rounded-xl bg-danger-bg px-4 py-3 text-sm font-medium text-danger">
                {error}
              </p>
            ) : latestPets.length === 0 ? (
              <p className="py-10 text-center text-sm">
                No pets are waiting for a home right now. Please check back
                soon.
              </p>
            ) : (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {latestPets.map((pet) => (
                  <PetCard key={pet.PetID} pet={pet} />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}

export default HomePage;
