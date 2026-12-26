// Ungesicherter Aufruf: sofort auf https wechseln (zusätzlich zu "Enforce HTTPS" bei GitHub)
if (location.protocol === 'http:' && /(^|\.)bloodvell\.com$/.test(location.hostname)) location.replace('https://bloodvell.com' + location.pathname + location.search + location.hash);
