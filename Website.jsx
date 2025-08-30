import React from 'react';

export default function Website() {
  const [showThanks, setShowThanks] = React.useState(false);

  React.useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get('thankyou') === '1') setShowThanks(true);
    } catch {}

    // Smoke tests (simple console checks)
    const tests = [];
    tests.push(["Packages section exists", !!document.getElementById('packages')]);
    tests.push(["Booking section exists", !!document.getElementById('booking')]);
    const modal = document.getElementById('thanksModal');
    tests.push(["Thank-you modal exists", !!modal]);
    tests.push(["Thank-you modal hidden by default (no ?thankyou=1)", !(new URLSearchParams(window.location.search).get('thankyou')==='1') ? (modal?.getAttribute('data-open') !== 'true') : true]);
    tests.push(["Compare table exists", !!document.getElementById('compareTable')]);
    console.table(tests.map(([test, pass]) => ({ test, pass })));
  }, []);

  return (
    <main className="min-h-screen bg-white text-gray-900">
      {/* NAVBAR */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <a href="#home" className="flex items-center gap-2">
            <span className="inline-block w-9 h-9 rounded-xl bg-black text-white grid place-items-center font-bold">M&M</span>
            <span className="font-semibold tracking-tight">Memories & Magic Photobooth</span>
          </a>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#packages" className="hover:text-black/70">Packages</a>
            <a href="#gallery" className="hover:text-black/70">Gallery</a>
            <a href="#reviews" className="hover:text-black/70">Reviews</a>
            <a href="#faq" className="hover:text-black/70">FAQ</a>
            <a href="#booking" className="px-4 py-2 rounded-xl bg-black text-white hover:opacity-90">Book Now</a>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section id="home" className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img
            src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1600&auto=format&fit=crop"
            alt="Photobooth backdrop"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="max-w-6xl mx-auto px-4 py-20 sm:py-28 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight">
              Make Every Moment <span className="underline decoration-amber-400">Unforgettable</span>
            </h1>
            <p className="mt-4 text-lg text-gray-700">
              Premium photobooth experiences for weddings, birthdays, corporate events, and school nights—serving DFW & beyond.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#booking" className="px-5 py-3 rounded-xl bg-black text-white hover:opacity-90">Check Availability</a>
              <a href="#packages" className="px-5 py-3 rounded-xl border border-black hover:bg-black hover:text-white">View Packages</a>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {["party","wedding","friends"].map((k, i) => (
              <img key={i} className="rounded-2xl object-cover aspect-[3/4] shadow-md"
                   src={`https://images.unsplash.com/photo-1514511547113-bfffc2874a05?q=80&w=1200&auto=format&fit=crop&ixid=${i}`}
                   alt="Event" />
            ))}
          </div>
        </div>
      </section>

      {/* PACKAGES */}
      <section id="packages" className="bg-gray-50 border-y">
        <div className="max-w-6xl mx-auto px-4 py-16">
          <h2 className="text-3xl font-bold">Packages</h2>
          <p className="mt-2 text-gray-700">
            <span className="font-semibold">Bronze, Silver, Gold, Platinum</span> packages. All packages include <span className="font-semibold">unlimited pictures</span> and <span className="font-semibold">immediate digital sharing</span>.
          </p>

          <div className="mt-8 grid md:grid-cols-4 gap-6">
            {/* Bronze */}
            <div className="rounded-2xl border bg-white p-6 shadow-sm">
              <img src="https://images.unsplash.com/photo-1541534401786-2077eed87a72?q=80&w=800&auto=format&fit=crop" alt="Bronze package" className="w-full aspect-video object-cover rounded-xl mb-4" />
              <h3 className="text-xl font-semibold">Bronze</h3>
              <p className="text-gray-600">Photobooth only</p>
              <ul className="mt-4 space-y-2 text-sm text-gray-800">
                <li>1hr – $75</li>
                <li>2hr – $120</li>
                <li>3hr – $150</li>
              </ul>
            </div>

            {/* Silver */}
            <div className="rounded-2xl border bg-white p-6 shadow-sm">
              <img src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=800&auto=format&fit=crop" alt="Silver package" className="w-full aspect-video object-cover rounded-xl mb-4" />
              <h3 className="text-xl font-semibold">Silver</h3>
              <p className="text-gray-600">Photobooth + backdrop</p>
              <ul className="mt-4 space-y-2 text-sm text-gray-800">
                <li>1hr – $100</li>
                <li>2hr – $150</li>
                <li>3hr – $180</li>
              </ul>
              <p className="mt-3 text-sm text-gray-500">Good for birthdays, bridal showers, and other events</p>
            </div>

            {/* Gold (Most Popular) */}
            <div className="rounded-2xl border-2 border-black bg-white p-6 shadow-lg relative">
              <span className="absolute -top-3 right-4 text-xs bg-amber-300 px-2 py-1 rounded-full">Most Popular</span>
              <img src="https://images.unsplash.com/photo-1521335629791-ce4aec67dd53?q=80&w=800&auto=format&fit=crop" alt="Gold package" className="w-full aspect-video object-cover rounded-xl mb-4" />
              <h3 className="text-xl font-semibold">Gold</h3>
              <p className="text-gray-600">Photobooth + backdrop + external lights</p>
              <ul className="mt-4 space-y-2 text-sm text-gray-800">
                <li>1hr – $120</li>
                <li>2hr – $180</li>
                <li>3hr – $230</li>
              </ul>
              <p className="mt-3 text-sm text-gray-500">Good for weddings and anniversaries</p>
            </div>

            {/* Platinum */}
            <div className="rounded-2xl border bg-white p-6 shadow-sm">
              <img src="https://images.unsplash.com/photo-1530103862676-de8c9debad1d?q=80&w=800&auto=format&fit=crop" alt="Platinum package" className="w-full aspect-video object-cover rounded-xl mb-4" />
              <h3 className="text-xl font-semibold">Platinum</h3>
              <p className="text-gray-600">Photobooth + backdrop + external lights + digital prints</p>
              <ul className="mt-4 space-y-2 text-sm text-gray-800">
                <li>1hr – $150</li>
                <li>2hr – $230</li>
                <li>3hr – $300</li>
              </ul>
            </div>
          </div>

          {/* Compare table */}
          <div className="mt-12">
            <h3 className="text-xl font-semibold">Compare packages</h3>
            <div className="mt-4 overflow-x-auto rounded-2xl border bg-white">
              <table id="compareTable" className="w-full text-sm">
                <thead className="bg-gray-50 text-left">
                  <tr>
                    <th className="p-3">Feature</th>
                    <th className="p-3">Bronze</th>
                    <th className="p-3">Silver</th>
                    <th className="p-3">Gold</th>
                    <th className="p-3">Platinum</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  <tr>
                    <td className="p-3">Unlimited pictures</td>
                    <td className="p-3">✓</td><td className="p-3">✓</td><td className="p-3">✓</td><td className="p-3">✓</td>
                  </tr>
                  <tr>
                    <td className="p-3">Immediate digital sharing</td>
                    <td className="p-3">✓</td><td className="p-3">✓</td><td className="p-3">✓</td><td className="p-3">✓</td>
                  </tr>
                  <tr>
                    <td className="p-3">Photobooth</td>
                    <td className="p-3">✓</td><td className="p-3">✓</td><td className="p-3">✓</td><td className="p-3">✓</td>
                  </tr>
                  <tr>
                    <td className="p-3">Backdrop</td>
                    <td className="p-3">—</td><td className="p-3">✓</td><td className="p-3">✓</td><td className="p-3">✓</td>
                  </tr>
                  <tr>
                    <td className="p-3">External lights</td>
                    <td className="p-3">—</td><td className="p-3">—</td><td className="p-3">✓</td><td className="p-3">✓</td>
                  </tr>
                  <tr>
                    <td className="p-3">Digital prints</td>
                    <td className="p-3">—</td><td className="p-3">—</td><td className="p-3">—</td><td className="p-3">✓</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="p-3 font-medium">1 hr</td>
                    <td className="p-3">$75</td><td className="p-3">$100</td><td className="p-3">$120</td><td className="p-3">$150</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="p-3 font-medium">2 hr</td>
                    <td className="p-3">$120</td><td className="p-3">$150</td><td className="p-3">$180</td><td className="p-3">$230</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="p-3 font-medium">3 hr</td>
                    <td className="p-3">$150</td><td className="p-3">$180</td><td className="p-3">$230</td><td className="p-3">$300</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section id="gallery" className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold">Gallery</h2>
        <p className="mt-2 text-gray-600">Some recent events and setups.</p>
        <div className="mt-6 grid sm:grid-cols-2 md:grid-cols-3 gap-3">
          {[3,4,5,6,7,8].map((i) => (
            <img key={i} className="rounded-2xl object-cover aspect-video"
                 src={`https://images.unsplash.com/photo-1521335629791-ce4aec67dd53?q=80&w=1400&auto=format&fit=crop&ixid=${i}`}
                 alt="Gallery item" />
          ))}
        </div>
      </section>

      {/* BOOKING */}
      <section id="booking" className="bg-black text-white">
        <div className="max-w-6xl mx-auto px-4 py-16">
          <h2 className="text-3xl font-bold">Check Availability</h2>
          <p className="mt-2 text-white/80">Reserve easily using Google Forms. Dates sync automatically with Google Sheets & Calendar.</p>

          <div className="mt-8 grid md:grid-cols-2 gap-8">
            {/* Google Form */}
            <div className="rounded-2xl bg-white text-black p-6">
              <h3 className="text-xl font-semibold">Book with Google Form</h3>
              <p className="mt-2 text-gray-700">Fill out the form, and we’ll confirm availability. Your responses are saved to Google Sheets and synced with our Calendar.</p>
              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLSfbwWVmEOjOfEgBwv6cCppxM5HvwM-IJ3ogK175-wSvN2A92Q/viewform?usp=sharing&ouid=107469355653973046011"
                target="_blank" rel="noreferrer"
                className="mt-4 inline-block px-4 py-2 rounded-xl bg-black text-white"
              >Open Booking Form</a>
              <p className="mt-3 text-xs text-gray-600">(Replace the link with your Google Form.)</p>
            </div>

            {/* Thank You Message */}
            <div className="rounded-2xl border border-white/20 p-6">
              <h3 className="text-xl font-semibold">What happens next?</h3>
              <p className="mt-2 text-white/80">After submitting, you’ll see a thank-you page confirming your request. Our team will reach out within 24 hours with confirmation and next steps.</p>
              <p className="mt-4 text-sm text-white/60">We’ll also send a calendar invite once your date is locked.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-white">
        <div className="max-w-6xl mx-auto px-4 py-10 grid sm:grid-cols-2 md:grid-cols-4 gap-8 text-sm">
          <div>
            <div className="font-semibold">Memories & Magic Photobooth</div>
            <p className="mt-2 text-gray-600">DFW • Weddings • Birthdays • Corporate</p>
          </div>
          <div>
            <div className="font-semibold">Contact</div>
            <p className="mt-2 text-gray-600">📞 (XXX) XXX‑XXXX</p>
            <p className="text-gray-600">✉️ hello@memoriesandmagic.com</p>
          </div>
          <div>
            <div className="font-semibold">Social</div>
            <a href="https://www.instagram.com/memoriesaandmagic/" target="_blank" rel="noreferrer" className="block mt-2 hover:underline">Instagram</a>
            <a href="#" className="hover:underline">TikTok</a>
          </div>
          <div>
            <div className="font-semibold">Legal</div>
            <a href="#" className="block mt-2 hover:underline">Terms</a>
            <a href="#" className="hover:underline">Privacy</a>
          </div>
        </div>
        <div className="border-t">
          <div className="max-w-6xl mx-auto px-4 py-6 text-xs text-gray-500">© {new Date().getFullYear()} Memories & Magic. All rights reserved.</div>
        </div>
      </footer>

      {/* THANK YOU MODAL */}
      {showThanks && (
        <div
          id="thanksModal"
          role="dialog"
          aria-modal="true"
          data-open={showThanks ? 'true' : 'false'}
          className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-4"
        >
          <div className="max-w-md w-full rounded-2xl bg-white p-8 text-center shadow-xl">
            <h3 className="text-2xl font-extrabold">Thank you! 🎉</h3>
            <p className="mt-2 text-gray-700">We received your booking inquiry. We'll reach out shortly to confirm details.</p>
            <button
              onClick={() => {
                setShowThanks(false);
                try {
                  const url = new URL(window.location.href);
                  url.searchParams.delete('thankyou');
                  window.history.replaceState({}, '', url.toString());
                } catch {}
              }}
              className="mt-6 inline-block px-5 py-3 rounded-xl bg-black text-white"
            >Close</button>
          </div>
        </div>
      )}
    </main>
  );
}
