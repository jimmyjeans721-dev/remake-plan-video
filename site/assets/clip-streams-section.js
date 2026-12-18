// Inject the "Clip streams without the editing" section
(function() {
  const html = `<section style="padding: 64px 16px; background: white;"><div style="max-width: 1280px; margin: 0 auto;"><div style="text-align: center; margin-bottom: 48px;"><h2 style="font-size: 2.25rem; font-weight: bold; margin-bottom: 12px; color: #1a1a1a;">Clip streams without the editing</h2><p style="font-size: 1.125rem; color: #666;">every job between a stream and a post</p></div><div style="background: linear-gradient(to bottom, #fef3c7, #fef3c7); border-radius: 16px; padding: 24px;"><div style="display: grid; grid-template-columns: 1fr; gap: 16px; margin-bottom: 16px;"><div style="display: flex; align-items: center;"><span style="font-size: 1.125rem; font-weight: 600; color: #1a1a1a;">Find the moments</span></div><div style="display: flex; align-items: center; gap: 8px;"><span style="font-size: 0.875rem; color: #999; text-decoration: line-through;">Scrub hours of stream</span></div><div style="display: flex; align-items: center; gap: 8px;"><svg style="width: 20px; height: 20px; color: #16a34a; fill: currentColor;" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/></svg><span style="font-size: 0.875rem; color: #1a1a1a;">Ranked for you, best first</span></div></div><div style="display: grid; grid-template-columns: 1fr; gap: 16px; margin-bottom: 16px;"><div style="display: flex; align-items: center;"><span style="font-size: 1.125rem; font-weight: 600; color: #1a1a1a;">Cut the clip</span></div><div style="display: flex; align-items: center; gap: 8px;"><span style="font-size: 0.875rem; color: #999; text-decoration: line-through;">Fudge the start and end</span></div><div style="display: flex; align-items: center; gap: 8px;"><svg style="width: 20px; height: 20px; color: #16a34a; fill: currentColor;" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/></svg><span style="font-size: 0.875rem; color: #1a1a1a;">Setup to payoff, in whole sentences</span></div></div><div style="display: grid; grid-template-columns: 1fr; gap: 16px; margin-bottom: 16px;"><div style="display: flex; align-items: center;"><span style="font-size: 1.125rem; font-weight: 600; color: #1a1a1a;">Frame it for phones</span></div><div style="display: flex; align-items: center; gap: 8px;"><span style="font-size: 0.875rem; color: #999; text-decoration: line-through;">Crop and stack by hand</span></div><div style="display: flex; align-items: center; gap: 8px;"><svg style="width: 20px; height: 20px; color: #16a34a; fill: currentColor;" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/></svg><span style="font-size: 0.875rem; color: #1a1a1a;">Facecam found, layouts per game</span></div></div><div style="display: grid; grid-template-columns: 1fr; gap: 16px; margin-bottom: 16px;"><div style="display: flex; align-items: center;"><span style="font-size: 1.125rem; font-weight: 600; color: #1a1a1a;">Caption it</span></div><div style="display: flex; align-items: center; gap: 8px;"><span style="font-size: 0.875rem; color: #999; text-decoration: line-through;">Type and time every word</span></div><div style="display: flex; align-items: center; gap: 8px;"><svg style="width: 20px; height: 20px; color: #16a34a; fill: currentColor;" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/></svg><span style="font-size: 0.875rem; color: #1a1a1a;">Every word timed for you</span></div></div><div style="display: grid; grid-template-columns: 1fr; gap: 16px; margin-bottom: 16px;"><div style="display: flex; align-items: center;"><span style="font-size: 1.125rem; font-weight: 600; color: #1a1a1a;">Write a hook</span></div><div style="display: flex; align-items: center; gap: 8px;"><span style="font-size: 0.875rem; color: #999; text-decoration: line-through;">Stare at a blank line</span></div><div style="display: flex; align-items: center; gap: 8px;"><svg style="width: 20px; height: 20px; color: #16a34a; fill: currentColor;" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/></svg><span style="font-size: 0.875rem; color: #1a1a1a;">One written for each clip</span></div></div><div style="display: grid; grid-template-columns: 1fr; gap: 16px; margin-bottom: 16px;"><div style="display: flex; align-items: center;"><span style="font-size: 1.125rem; font-weight: 600; color: #1a1a1a;">Post it</span></div><div style="display: flex; align-items: center; gap: 8px;"><span style="font-size: 0.875rem; color: #999; text-decoration: line-through;">Upload to each app</span></div><div style="display: flex; align-items: center; gap: 8px;"><svg style="width: 20px; height: 20px; color: #16a34a; fill: currentColor;" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/></svg><span style="font-size: 0.875rem; color: #1a1a1a;">TikTok, Shorts & Reels in one post</span></div></div></div><div style="text-align: center; margin-top: 48px;"><p style="color: #666;">Save hours on every video you make</p></div></div></section>`;

  function inject() {
    const sections = document.querySelectorAll('section');
    if (sections.length === 0) return false;
    
    // Find the pricing section or insert before the last major section
    let insertBefore = null;
    for (let i = 0; i < sections.length; i++) {
      const text = sections[i].textContent || '';
      if (text.includes('pricing') || text.includes('Pricing')) {
        insertBefore = sections[i];
        break;
      }
    }
    
    const temp = document.createElement('div');
    temp.innerHTML = html;
    const newSection = temp.firstElementChild;
    
    if (insertBefore) {
      insertBefore.parentNode.insertBefore(newSection, insertBefore);
    } else if (document.body) {
      // Insert near the end if we can't find pricing
      document.body.insertBefore(newSection, document.body.lastElementChild);
    }
    
    return true;
  }

  // Try multiple times to inject
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(inject, 500));
  } else {
    inject();
  }
  
  // Retry with observer
  setTimeout(() => {
    if (!document.querySelector('[style*="Clip streams"]')) {
      inject();
    }
  }, 2000);
})();
