export default function Hero() {
  return (
    <section className="pt-24 pb-14 sm:pt-28 sm:pb-20 px-5 bg-gradient-to-br from-brand-50 via-white to-white overflow-hidden">
      <div className="max-w-content mx-auto">
        <div className="max-w-2xl">
          <span className="hero-anim-1 inline-block mb-4 text-xs font-semibold uppercase tracking-widest text-brand-600 bg-brand-100 px-3 py-1 rounded-full">
            Mjukvaruutvecklare · Växjö
          </span>

          <h1 className="hero-anim-2 text-[2.125rem] sm:text-5xl font-bold text-ink leading-tight mb-5">
            Från teknisk support
            <br />
            <span className="text-brand-600">till utvecklare.</span>
          </h1>

          <p className="hero-anim-3 text-base sm:text-lg text-muted leading-relaxed mb-8 max-w-xl">
            Jag heter Richard och är mjukvaruutvecklare i Växjö. Jag har gjort
            utvecklarpraktik på Sigma Technology, frilansat som utvecklare och byggt
            webbplats och biljettsystem åt ESN Växjö. Innan dess arbetade jag i över
            fyra år med teknisk support, bland annat för Electronic Arts.
          </p>

          <div className="hero-anim-4 flex flex-col sm:flex-row gap-3 sm:gap-4">
            <a
              href="#erfarenhet"
              className="text-center font-semibold bg-brand-500 text-white px-7 py-3.5 rounded-xl hover:bg-brand-600 hover:shadow-xl hover:shadow-brand-200 hover:-translate-y-1 active:bg-brand-600 transition-all duration-200 shadow-md shadow-brand-200"
            >
              Se min erfarenhet
            </a>
            <a
              href="#kontakt"
              className="text-center font-semibold text-brand-700 bg-white border border-brand-200 px-7 py-3.5 rounded-xl hover:bg-brand-50 hover:-translate-y-1 active:bg-brand-50 transition-all duration-200"
            >
              Kontakta mig →
            </a>
          </div>

          <div className="hero-anim-5 mt-10 sm:mt-12 flex flex-col sm:flex-row sm:flex-wrap gap-3 sm:gap-6 text-sm text-muted">
            <div className="flex items-center gap-2">
              <CheckIcon />
              <span>Utvecklarpraktik på Sigma Technology</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckIcon />
              <span>Ghost CMS och biljettsystem för ESN Växjö</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckIcon />
              <span>4+ år teknisk support, bl.a. för Electronic Arts</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function CheckIcon() {
  return (
    <svg className="w-5 h-5 text-brand-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
  )
}
