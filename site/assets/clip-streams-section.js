// Inject the "Clip streams without the editing" section above the pricing section
(function() {
  const html = `
    <section class="clip-streams-section py-16 md:py-24 lg:py-32 px-4 md:px-6 lg:px-8">
      <div class="max-w-6xl mx-auto">
        <!-- Header -->
        <div class="mb-12 md:mb-16 text-center">
          <h2 class="text-4xl md:text-5xl font-bold text-foreground mb-3">
            Clip streams without the editing
          </h2>
          <p class="text-lg md:text-xl text-muted-foreground">
            every job between a stream and a post
          </p>
        </div>

        <!-- Comparison Table -->
        <div class="overflow-hidden rounded-2xl bg-gradient-to-b from-amber-50 to-amber-50/95 p-6 md:p-8">
          <div class="space-y-4">
            <!-- Row 1 -->
            <div class="grid grid-cols-1 gap-4 md:grid-cols-3">
              <div class="flex items-center">
                <span class="text-lg font-semibold text-gray-900">Find the moments</span>
              </div>
              <div class="flex items-center gap-2 md:gap-0 md:block">
                <span class="text-sm font-medium text-gray-500 md:hidden">By hand</span>
                <span class="text-sm text-gray-600 line-through decoration-gray-400">Scrub hours of stream</span>
              </div>
              <div class="flex items-center gap-2">
                <svg class="h-5 w-5 flex-shrink-0 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                </svg>
                <span class="text-sm text-gray-900">Ranked for you, best first</span>
              </div>
            </div>

            <!-- Row 2 -->
            <div class="grid grid-cols-1 gap-4 md:grid-cols-3">
              <div class="flex items-center">
                <span class="text-lg font-semibold text-gray-900">Cut the clip</span>
              </div>
              <div class="flex items-center gap-2 md:gap-0 md:block">
                <span class="text-sm font-medium text-gray-500 md:hidden">By hand</span>
                <span class="text-sm text-gray-600 line-through decoration-gray-400">Fudge the start and end</span>
              </div>
              <div class="flex items-center gap-2">
                <svg class="h-5 w-5 flex-shrink-0 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                </svg>
                <span class="text-sm text-gray-900">Setup to payoff, in whole sentences</span>
              </div>
            </div>

            <!-- Row 3 -->
            <div class="grid grid-cols-1 gap-4 md:grid-cols-3">
              <div class="flex items-center">
                <span class="text-lg font-semibold text-gray-900">Frame it for phones</span>
              </div>
              <div class="flex items-center gap-2 md:gap-0 md:block">
                <span class="text-sm font-medium text-gray-500 md:hidden">By hand</span>
                <span class="text-sm text-gray-600 line-through decoration-gray-400">Crop and stack by hand</span>
              </div>
              <div class="flex items-center gap-2">
                <svg class="h-5 w-5 flex-shrink-0 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                </svg>
                <span class="text-sm text-gray-900">Facecam found, layouts per game</span>
              </div>
            </div>

            <!-- Row 4 -->
            <div class="grid grid-cols-1 gap-4 md:grid-cols-3">
              <div class="flex items-center">
                <span class="text-lg font-semibold text-gray-900">Caption it</span>
              </div>
              <div class="flex items-center gap-2 md:gap-0 md:block">
                <span class="text-sm font-medium text-gray-500 md:hidden">By hand</span>
                <span class="text-sm text-gray-600 line-through decoration-gray-400">Type and time every word</span>
              </div>
              <div class="flex items-center gap-2">
                <svg class="h-5 w-5 flex-shrink-0 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                </svg>
                <span class="text-sm text-gray-900">Every word timed for you</span>
              </div>
            </div>

            <!-- Row 5 -->
            <div class="grid grid-cols-1 gap-4 md:grid-cols-3">
              <div class="flex items-center">
                <span class="text-lg font-semibold text-gray-900">Write a hook</span>
              </div>
              <div class="flex items-center gap-2 md:gap-0 md:block">
                <span class="text-sm font-medium text-gray-500 md:hidden">By hand</span>
                <span class="text-sm text-gray-600 line-through decoration-gray-400">Stare at a blank line</span>
              </div>
              <div class="flex items-center gap-2">
                <svg class="h-5 w-5 flex-shrink-0 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                </svg>
                <span class="text-sm text-gray-900">One written for each clip</span>
              </div>
            </div>

            <!-- Row 6 -->
            <div class="grid grid-cols-1 gap-4 md:grid-cols-3">
              <div class="flex items-center">
                <span class="text-lg font-semibold text-gray-900">Post it</span>
              </div>
              <div class="flex items-center gap-2 md:gap-0 md:block">
                <span class="text-sm font-medium text-gray-500 md:hidden">By hand</span>
                <span class="text-sm text-gray-600 line-through decoration-gray-400">Upload to each app</span>
              </div>
              <div class="flex items-center gap-2">
                <svg class="h-5 w-5 flex-shrink-0 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                </svg>
                <span class="text-sm text-gray-900">TikTok, Shorts & Reels in one post</span>
              </div>
            </div>
          </div>
        </div>

        <!-- CTA or Additional Content -->
        <div class="mt-12 md:mt-16 text-center">
          <p class="text-muted-foreground">
            Save hours on every video you make
          </p>
        </div>
      </div>
    </section>
  `;

  // Try to inject before the pricing section or at a suitable location
  function inject() {
    // Look for a container to inject into
    const root = document.getElementById('root');
    const pricingLink = Array.from(document.querySelectorAll('a')).find(a => a.href && a.href.includes('/pricing'));
    
    if (root) {
      // Create a temporary div to hold our section
      const temp = document.createElement('div');
      temp.innerHTML = html;
      root.appendChild(temp.firstElementChild);
      return true;
    }
    return false;
  }

  // Inject when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', inject);
  } else {
    inject();
  }

  // Also try MutationObserver in case content loads later
  const observer = new MutationObserver(() => {
    if (document.querySelector('.clip-streams-section')) {
      observer.disconnect();
    }
  });
  observer.observe(document.documentElement, { childList: true, subtree: true });
})();
