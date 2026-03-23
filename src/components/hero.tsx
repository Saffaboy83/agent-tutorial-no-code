export function Hero() {
  return (
    <section className="relative min-h-[85vh] flex flex-col justify-center items-center text-center px-6 py-16 overflow-hidden">
      {/* Glow background */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[600px] bg-green/15 rounded-full blur-[120px] animate-pulse" />
      </div>

      <div className="relative z-10 max-w-[720px]">
        <span className="inline-block bg-green-glow border border-green text-green px-5 py-1.5 rounded-full text-sm font-semibold tracking-wide uppercase mb-6">
          Free Tutorial
        </span>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-[1.1] mb-6">
          Build Your First{" "}
          <span className="text-green">AI Agent</span>{" "}
          in 10 Minutes
        </h1>

        <p className="text-lg text-gray-light max-w-[560px] mx-auto mb-8">
          No coding skills. No expensive tools. Just a clear 6-step process
          that anyone can follow to build an AI agent that works for you 24/7.
        </p>

        <span className="text-gray text-sm">8 min read</span>
      </div>
    </section>
  );
}
