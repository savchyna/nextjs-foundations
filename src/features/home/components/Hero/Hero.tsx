import styles from "./Hero.module.css";
import Button from "@/components/ui/Button";

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden rounded-xl bg-ink p-5 text-white md:p-[6%]">
      <div className="w-[82%] md:w-[60%] lg:w-[50%]">
        <h1 className="mb-6">Wear the framework you ship with.</h1>
        <p className="mb-6">
          Premium swag for developers who build with Vercel. From tees to tech
          gear, represent the tools you love.
        </p>
        <Button href="/search" variant={"secondary"}>
          Browse All Products
          <svg
            aria-hidden="true"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M4 12h16m-7-7 7 7-7 7" />
          </svg>
        </Button>
      </div>
      <div className={styles.prism} aria-hidden="true" />
    </section>
  );
}
