import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";
import useAuth from "../../hooks/useAuth";

function CtaBanner() {
  const { isAuthenticated } = useAuth();

  return (
    <section className="bg-brand mx-13 my-6 rounded-3xl px-6 py-16 sm:px-12 lg:px-16 transition duration-300 ease-in-out hover:scale-102 hover:shadow-xl">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl">
          <p className="flex items-center gap-2 text-sm text-brand-contrast/90">
            <Sparkles size={16} /> For the love of paws
          </p>
          <h2 className="mt-3 text-3xl font-semibold leading-tight text-brand-contrast sm:text-4xl">
            Give Your Pet the Love &amp; Care They Deserve
          </h2>
          <p className="mt-4 text-base text-brand-contrast/90">
            Good care is closer than you think. Keep every vaccine, visit and reminder in one
            place.
          </p>
        </div>

        <Link
          to={isAuthenticated ? "/my-pets" : "/register"}
          className="inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-full bg-section px-7 py-3.5 text-sm font-medium text-brand shadow-sm transition hover:bg-white md:self-auto"
        >
          Start caring <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
}

export default CtaBanner;
