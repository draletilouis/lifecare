/* The page for one department, rendered by scripts/build.js from data/departments.js.
   The shell blocks are left empty here: the build fills them from index.html.
   Text that comes from data/site.js is marked with data-fact so it stays in step. */

module.exports = function renderDepartment(d, { site, icon, escapeHtml: e, category, when, related, all, people, teamTitle }) {
  // Wards, the Neonatal ICU, the pharmacy and the ambulance are not booked in advance, so their pages
  // offer a call instead of an appointment.
  const bookable = d.bookable !== false;
  const line = d.callLine === 'emergency' ? 'phones.emergency' : 'phones.main';
  // The title search engines show: worded as people search where data/departments.js gives one.
  const title = d.searchTitle ? `${d.searchTitle} | ${site.name}` : `${d.name} | ${site.name}, Arua`;
  // The description starts with the department and the town, so a search result says where it is.
  const description = `${d.name} at ${site.name}, Arua. ${d.summary}`;
  const list = (items) =>
    `<ul class="check-list">\n${items.map((item) => `                <li>${icon('check')}<span>${e(item)}</span></li>`).join('\n')}\n              </ul>`;

  const services = d.services
    .map(([name, text]) => `            <li class="service">\n              <h3>${e(name)}</h3>\n              <p>${e(text)}</p>\n            </li>`)
    .join('\n');

  const warning = d.warning
    ? `
          <div class="callout callout--urgent" role="note">
            <p class="callout__title">${icon('alert')} ${e(d.warning.title)}</p>
            <ul>
${d.warning.items.map((item) => `              <li>${e(item)}</li>`).join('\n')}
            </ul>
            <p class="callout__action">Call <a href="tel:" data-fact-href="tel:phones.emergency"><strong data-fact="phones.emergency"></strong></a> or come straight to Accident &amp; Emergency, open 24 hours.</p>
          </div>
`
    : '';

  const visiting = d.showVisiting
    ? `
          <h2 id="visiting">Visiting hours</h2>
          <p>Visitors help patients recover. To let patients rest and the team work, please visit during these times, and keep to two visitors at a bedside.</p>
          <table class="hours-table" style="margin-top:1.25rem">
            <tbody>
              <!-- build:visiting-hours -->
              <!-- /build:visiting-hours -->
            </tbody>
          </table>
`
    : '';

  const team = people.length
    ? `
          <h2 id="team">${e(teamTitle)}</h2>
          <div class="people people--compact">
${people.join('\n')}
          </div>
`
    : '';

  const faqs = d.faqs
    .map(([q, a]) => `            <details class="faq__item">\n              <summary>${e(q)}${icon('chevron')}</summary>\n              <p>${e(a)}</p>\n            </details>`)
    .join('\n');

  const serviceCards = (items) => items
    .map((r) => `          <a href="${r.url}" class="dept-tile">
            <span class="dept-tile__name">${e(r.name)} ${icon('arrow')}</span>
            <span class="dept-tile__text">${e(r.card)}</span>
          </a>`)
    .join('\n');

  const parent = all.find((item) => item.slug === d.parent);
  const children = (d.children || []).map((slug) => all.find((item) => item.slug === slug));
  const sideNav = all
    .map((x) => `              <li><a href="${x.url}"${x.slug === d.slug ? ' aria-current="page"' : ''}>${e(x.name)}</a></li>`)
    .join('\n');

  const photo = d.photo
    ? `
          <figure class="page-hero__media">${d.photo.stock ? `
            <!-- Placeholder photograph (stock). Replace with the hospital's own: see assets/photos/CREDITS.md -->` : ''}
            <img src="/assets/photos/${d.photo.file}-1600.jpg" srcset="/assets/photos/${d.photo.file}-800.jpg 800w, /assets/photos/${d.photo.file}-1600.jpg 1600w" sizes="(max-width: 1024px) 100vw, 42vw" alt="${e(d.photo.alt)}" width="1600" height="${d.photo.generated ? 1067 : 1200}" fetchpriority="high"${d.photo.position ? ` style="object-position: ${d.photo.position}"` : ''} />
${d.photo.generated ? '            <figcaption>AI-generated illustration</figcaption>' : ''}
          </figure>`
    : '';

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'MedicalWebPage',
    name: title,
    description,
    url: `${site.url}/departments/${d.slug}/`,
    inLanguage: 'en',
    isPartOf: { '@id': `${site.url}/#website` },
    about: {
      '@type': 'MedicalClinic',
      name: `${d.name}, ${site.name}`,
      url: `${site.url}/departments/${d.slug}/`,
      parentOrganization: { '@id': `${site.url}/#hospital` },
      address: {
        '@type': 'PostalAddress',
        streetAddress: site.address.street,
        addressLocality: site.address.city,
        addressRegion: site.address.region,
        addressCountry: 'UG',
      },
      ...(site.geo ? { geo: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng } } : {}),
      ...(d.services && d.services.length ? { availableService: d.services.map(([name]) => ({ '@type': 'MedicalProcedure', name })) } : {}),
    },
    breadcrumb: {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${site.url}/` },
        { '@type': 'ListItem', position: 2, name: 'Departments & Services', item: `${site.url}/departments/` },
        ...(parent ? [{ '@type': 'ListItem', position: 3, name: parent.name, item: site.url + parent.url }] : []),
        { '@type': 'ListItem', position: parent ? 4 : 3, name: d.name, item: `${site.url}/departments/${d.slug}/` },
      ],
    },
  };

  return `<!DOCTYPE html>
<!-- Generated by scripts/build.js from data/departments.js and templates/department.js. Edit those, not this file. -->
<html lang="en" class="no-js">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${e(title)}</title>
  <meta name="description" content="${e(description)}" />
  <link rel="canonical" href="" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="${e(site.name)}" />
  <meta property="og:title" content="${e(title)}" />
  <meta property="og:description" content="${e(description)}" />
  <meta property="og:url" content="" />
  <meta property="og:image" content="" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:image" content="" />
  <script type="application/ld+json">
${JSON.stringify(schema, null, 2).replace(/^/gm, '    ')}
  </script>
  <!-- shell:head -->
  <!-- /shell:head -->
</head>
<body>
  <!-- shell:icons -->
  <!-- /shell:icons -->

  <!-- shell:header -->
  <!-- /shell:header -->

  <main id="main">
    <section class="page-hero">
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <ol>
            <li><a href="/">Home</a></li>
            <li><a href="/departments/">Departments &amp; Services</a></li>
${parent ? `            <li><a href="${parent.url}">${e(parent.name)}</a></li>` : ''}
            <li><span aria-current="page">${e(d.name)}</span></li>
          </ol>
        </nav>
        <div class="page-hero__grid">
          <div class="page-hero__content">
            <h1>${e(d.name)}</h1>
            <p class="lead">${e(d.summary)}</p>
            <div class="page-hero__actions">
${bookable
    ? `              <a href="/appointments/?department=${d.slug}" class="btn btn--primary btn--lg">Book an appointment</a>
              <a href="tel:" data-fact-href="tel:phones.main" class="text-link">${icon('phone')} Call reception</a>`
    : `              <a href="tel:" data-fact-href="tel:${line}" class="btn ${d.callLine === 'emergency' ? 'btn--urgent' : 'btn--primary'} btn--lg">${icon('phone')} ${d.callLine === 'emergency' ? 'Call the emergency line' : 'Call reception'}</a>`}
            </div>
          </div>${photo}
        </div>
      </div>
    </section>

    <div class="facts">
      <dl class="container facts__list">
        <div>
          <dt>${e(when.label)}</dt>
          <dd>${e(when.time)}${when.note ? `<small>${e(when.note)}</small>` : ''}</dd>
        </div>
        <div>
          <dt>Reception</dt>
          <dd><a href="tel:" data-fact-href="tel:phones.main" data-fact="phones.main"></a><small>Appointments and questions</small></dd>
        </div>
        <div>
          <dt>Payment</dt>
          <dd>Cash, mobile money or insurance<small><a href="/patients/#paying" class="link">How payment works</a></small></dd>
        </div>
        <div class="facts__urgent">
          <dt>Emergency, 24 hours</dt>
          <dd><a href="tel:" data-fact-href="tel:phones.emergency" data-fact="phones.emergency"></a><small>Or come straight to Accident &amp; Emergency</small></dd>
        </div>
      </dl>
    </div>

    <section class="section">
      <div class="container dept-layout">
        <article class="dept-main">
          <div class="prose">
${d.intro.map((p) => `            <p>${e(p)}</p>`).join('\n')}
          </div>

${children.length ? `          <h2>Radiology services</h2>
          <div class="tile-grid">
${serviceCards(children)}
          </div>` : ''}
          <h2 id="services">What we offer</h2>
          <ul class="service-list">
${services}
          </ul>
${team}${warning}
          <div class="two-lists">
            <div>
              <h2 id="when">${e(d.whenTitle || 'When to come to us')}</h2>
              ${list(d.whenToCome)}
            </div>
            <div>
              <h2 id="bring">What to bring</h2>
              ${list(d.bring)}
            </div>
          </div>
${visiting}
          <h2 id="faq">Common questions</h2>
          <div class="faq">
${faqs}
          </div>

          <p class="disclaimer">${icon('info')} This page describes our services in general terms. It is not a substitute for advice from a clinician who has examined you.</p>
        </article>

        <aside class="dept-aside">
          <div class="aside-card aside-card--cta">
${bookable
    ? `            <h2>See a clinician</h2>
            <p>Send an appointment request and our team will call you back to confirm a time.</p>
            <a href="/appointments/?department=${d.slug}" class="btn btn--primary btn--block">Request an appointment</a>`
    : `            <h2>Questions?</h2>
            <p>Call us or send a WhatsApp message.</p>
            <a href="tel:" data-fact-href="tel:${line}" class="btn btn--primary btn--block">${icon('phone')} ${d.callLine === 'emergency' ? 'Call the emergency line' : 'Call reception'}</a>`}
            <a href="https://wa.me/" data-fact-href="wa:phones.whatsapp" class="btn btn--whatsapp btn--block" target="_blank" rel="noopener noreferrer">${icon('whatsapp')} Message us on WhatsApp</a>
          </div>
          <nav class="aside-card" aria-label="All departments &amp; services">
            <h2>All departments &amp; services</h2>
            <ul class="side-nav">
${sideNav}
            </ul>
          </nav>
        </aside>
      </div>
    </section>

    <section class="section section--paper">
      <div class="container">
        <div class="section__head section__head--split">
          <h2>Related departments &amp; services</h2>
          <a href="/departments/" class="text-link">All departments &amp; services ${icon('arrow')}</a>
        </div>
        <div class="tile-grid">
${serviceCards(related)}
        </div>
      </div>
    </section>
  </main>

  <!-- shell:footer -->
  <!-- /shell:footer -->
</body>
</html>
`;
};
