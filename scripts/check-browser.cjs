const { readFileSync } = require('node:fs');
const assert = require('node:assert/strict');
const { mkdir } = require('node:fs/promises');
const { join } = require('node:path');
const { chromium, devices } = require('playwright');

const widths = [[320, 720], [360, 800], [390, 844], [412, 915], [768, 1024], [1024, 768], [1280, 800], [1440, 900]];
const slugs = ['privacidade', 'termos', 'exclusao', 'suporte'];
const output = process.env.CASA_SCREENSHOTS;
const axeSource = process.env.CASA_AXE_PATH && readFileSync(process.env.CASA_AXE_PATH, "utf8");
let browser;
let preview;
let base;
const results = [];

async function waitFor(page, expression) {
  await page.waitForFunction(expression, null, { timeout: 8000 });
}

async function screenshot(page, name, fullPage = false) {
  if (output) await page.screenshot({ path: join(output, name + '.jpg'), quality: 88, fullPage });
}

async function audit(page, state) {
  if (!axeSource) return;
  await page.evaluate(axeSource);
  const result = await page.evaluate(() => axe.run({
    runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'] },
  }));
  assert.deepEqual(result.violations.map(({ id, nodes }) => ({
    id, nodes: nodes.map(({ target, failureSummary }) => ({ target, failureSummary })),
  })), [], state);
  results.push(`axe ${state}: ${result.passes.length} regras aplicáveis sem violações detectadas`);
}

async function testResponsiveLayouts() {
  for (const [width, height] of widths) {
    for (const colorScheme of ['light', 'dark']) {
      const page = await browser.newPage({ viewport: { width, height }, colorScheme, reducedMotion: 'reduce' });
      const errors = [];
      page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
      page.on('pageerror', error => errors.push(error.message));
      page.on('response', response => {
        if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`);
      });

      for (const slug of ['', ...slugs.map((value) => value + '.html')]) {
        assert.equal((await page.goto(base + slug)).status(), 200);
        await page.evaluate(() => document.fonts.ready);
        assert.equal(await page.locator('h1').count(), 1);
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, `${slug} ${width} ${colorScheme}`);
        assert.equal(await page.getByRole('button', { name: 'Tema escuro' }).getAttribute('aria-pressed'), String(colorScheme === 'dark'));
        assert.equal(await page.locator('.brand img:visible').count(), 1);
        if (!slug) {
          assert.match(await page.locator('.brand img').evaluate(image => image.currentSrc),
            colorScheme === 'dark' ? /casa-lockup-dark\.svg$/ : /casa-lockup\.svg$/);
          assert.equal(await page.locator('a.store-badge').count(), 0);
          const badge = await page.locator('.store-badge').boundingBox();
          const video = await page.locator('video').boundingBox();
          assert.ok(badge && badge.y >= 0 && badge.y + badge.height <= height, 'Selo acima da dobra');
          assert.ok(video && video.y < height && video.width > 120, 'Filme visível na abertura');
          await screenshot(page, `hero-${width}-${colorScheme}`);
        }
        if (!slug && [390, 768, 1440].includes(width) || slug && [390, 1440].includes(width)) {
          await screenshot(page, `${slug.replace('.html', '') || 'home'}-${width}-${colorScheme}`, !slug && [390, 768, 1440].includes(width));
        }
        if ([390, 1440].includes(width)) await audit(page, `${slug || 'home'} ${width} ${colorScheme}`);
      }
      assert.deepEqual(errors, []);
      await page.close();
    }
  }
  results.push('Layout, tema automático e ausência de erros JS/HTTP: 5 páginas × 8 larguras × 2 temas');
}

async function testNavigation() {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
  const response = await page.goto(base.slice(0, -1));
  assert.equal(response.status(), 200);
  assert.equal(page.url(), base);
  assert.ok(response.request().redirectedFrom());
  await page.keyboard.press('Tab');
  assert.equal(await page.evaluate(() => document.activeElement.textContent.trim()), 'Pular para o conteúdo');
  await screenshot(page, 'foco-390-light');
  await page.keyboard.press('Enter');
  assert.equal(await page.evaluate(() => document.activeElement.id), 'conteudo');

  const menu = page.getByRole('button', { name: 'Menu' });
  await menu.focus();
  await page.keyboard.press('Enter');
  assert.equal(await menu.getAttribute('aria-expanded'), 'true');
  assert.equal(await page.evaluate(() => document.activeElement.textContent.trim()), 'Como funciona');
  await screenshot(page, 'menu-390-light');
  await page.keyboard.press('Escape');
  assert.equal(await menu.getAttribute('aria-expanded'), 'false');
  assert.equal(await menu.evaluate((button) => document.activeElement === button), true);
  await menu.click();
  const mainNav = page.getByRole('navigation', { name: 'Navegação principal' });
  assert.deepEqual(await mainNav.getByRole('link').allTextContents(), ['Como funciona', 'Privacidade', 'Exclusão de conta', 'Suporte']);
  await mainNav.getByRole('link', { name: 'Como funciona' }).click();
  assert.equal(await menu.getAttribute('aria-expanded'), 'false');
  assert.ok(page.url().endsWith('#como-funciona'));
  await page.getByRole('navigation', { name: 'Documentos e ajuda' }).getByRole('link', { name: 'Perguntas frequentes' }).click();
  assert.ok(page.url().endsWith('#faq'));
  const question = page.getByText('Como funciona uma compra parcial?', { exact: true });
  await question.focus();
  await page.keyboard.press('Enter');
  assert.equal(await question.locator('..').getAttribute('open'), '');
  await screenshot(page, 'faq-390-light');

  await page.getByRole('button', { name: 'Tema escuro' }).click();
  await page.getByRole('navigation', { name: 'Documentos e ajuda' }).getByRole('link', { name: 'Privacidade' }).click();
  assert.equal(await page.locator('#main-nav a[href="privacidade.html"]').getAttribute('aria-current'), 'page');
  assert.equal(await page.locator('html').getAttribute('data-theme'), 'dark');
  await page.getByRole('navigation', { name: 'Nesta página' }).getByRole('link', { name: 'Conservação, backups e segurança' }).click();
  assert.equal(await page.locator('h2:target').getAttribute('id'), 'sec-8');

  for (const slug of ['', ...slugs.map((value) => value + '.html')]) {
    await page.goto(base + slug);
    await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, `Fonte a 200% em ${slug || 'home'}`);
  }
  await screenshot(page, 'fonte-200-suporte-390-dark', true);
  await page.setViewportSize({ width: 720, height: 450 });
  await page.goto(base);
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
  await screenshot(page, 'reflow-zoom-200-home-720-dark');

  assert.equal((await page.goto(base + 'creditos.html')).status(), 404);
  assert.equal((await page.goto(base + 'endereco/ausente')).status(), 404);
  assert.equal(await page.getByRole('heading', { level: 1 }).textContent(), 'Página não encontrada');
  await audit(page, '404');
  await page.getByRole('link', { name: 'Voltar ao início' }).click();
  assert.equal(page.url(), base);
  await page.close();

  const basic = await browser.newPage({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  await basic.goto(base);
  assert.equal(await basic.getByRole('navigation', { name: 'Navegação principal' }).isVisible(), true);
  assert.equal(await basic.locator('video[controls]').count(), 1);
  await basic.close();

  const pointer = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  await pointer.goto(base);
  const primary = pointer.getByRole('link', { name: 'Conheça o app' });
  const restWeight = await primary.evaluate(link => getComputedStyle(link).textDecorationThickness);
  await primary.hover();
  assert.notEqual(await primary.evaluate(link => getComputedStyle(link).textDecorationThickness), restWeight);
  await screenshot(pointer, 'hover-1440-light');
  await pointer.close();
  results.push('Hover, teclado, salto ao conteúdo, menu/Escape, FAQ, âncora, persistência de tema, texto 200%, reflow, 404 e sem JS');
}


async function testProduct() {
  for (const width of [320, 390, 768, 1024, 1440]) {
    const isMobile = width <= 390;
    const page = await browser.newPage({
      viewport: { width, height: isMobile ? 844 : 900 },
      hasTouch: isMobile,
      reducedMotion: 'reduce',
    });
    await page.goto(base);
    await page.evaluate(() => document.fonts.ready);
    const gallery = page.locator('[data-demo]');
    const panel = gallery.locator('.demo-slide:visible');
    const tabs = gallery.getByRole('group', { name: 'Selecionar tela' });
    const orders = ['Início', 'Compras', 'Estoque', 'Orçamento'];
    await gallery.evaluate(element => element.scrollIntoView());
    assert.equal(await panel.count(), 1);
    assert.equal(await gallery.locator('.demo-slide img').count(), 1, 'Somente a captura inicial é instanciada');
    const height = (await gallery.boundingBox()).height;
    const geometry = () => panel.locator('.device').evaluate(device => {
      const rect = device.getBoundingClientRect();
      const frame = device.closest('[data-demo]').getBoundingClientRect();
      return [rect.x - frame.x, rect.y - frame.y, rect.width, rect.height];
    });
    const originalGeometry = await geometry();
    for (const [index, name] of orders.entries()) {
      const button = tabs.getByRole('button', { name, exact: true });
      if (isMobile) await button.tap();
      else await button.click();
      await page.waitForFunction(label => {
        const current = document.querySelector('.demo-slide[data-current] .demo-kicker');
        return current?.textContent.trim() === label;
      }, name);
      assert.equal(await button.getAttribute('aria-pressed'), 'true', name);
      assert.equal(await panel.getAttribute('aria-labelledby'), await button.getAttribute('aria-controls').then(id => id.replace('tela-', 'nome-')));
      await panel.locator('img').evaluate(image => image.decode());
      assert.ok(Math.abs((await gallery.boundingBox()).height - height) <= 2, `Altura estável em ${name} a ${width} px`);
      assert.ok((await geometry()).every((value, index) => Math.abs(value - originalGeometry[index]) <= 1), `Mesmo aparelho/posição: ${name} ${width}`);
      assert.equal(await gallery.locator('[data-demo-current]').textContent(), String(index + 1).padStart(2, '0'));
      assert.equal(await gallery.locator('[data-demo-status]').textContent(), `Tela ${index + 1} de 4: ${name}`);
    }

    const budget = tabs.getByRole('button', { name: 'Orçamento' });
    await budget.focus();
    await page.keyboard.press('ArrowRight');
    const first = tabs.getByRole('button', { name: 'Início' });
    assert.equal(await first.evaluate(button => document.activeElement === button), true);
    await page.keyboard.press('End');
    assert.equal(await budget.evaluate(button => document.activeElement === button), true);
    await page.keyboard.press('Home');
    assert.equal(await first.evaluate(button => document.activeElement === button), true);
    await page.keyboard.press('End');
    const next = gallery.getByRole('button', { name: 'Próxima tela' });
    await next.click();
    assert.equal(await first.getAttribute('aria-pressed'), 'true');
    assert.equal(await next.evaluate(button => document.activeElement === button), true);
    await gallery.getByRole('button', { name: 'Tela anterior' }).click();
    assert.equal(await budget.getAttribute('aria-pressed'), 'true');
    assert.match(await panel.getByRole('link', { name: 'Ampliar captura de Orçamento em nova aba' }).getAttribute('href'), /orcamento\.png$/);
    assert.match(await panel.getByRole('link', { name: 'Ver exemplo mensal de consumo e gastos em nova aba' }).getAttribute('href'), /orcamento-filme\.webp$/);
    await page.locator('.demo').evaluate(element => element.scrollIntoView());
    if ([390, 1440].includes(width)) await screenshot(page, isMobile ? 'showcase-mobile-390' : 'showcase-desktop-1440');
    if (width === 390) {
      await page.locator('footer').scrollIntoViewIfNeeded();
      await screenshot(page, 'footer-mobile');
    }
    await page.close();
  }

  const delayed = await browser.newPage({ viewport: { width: 390, height: 844 } });
  let finishImage;
  const waitForImage = new Promise(resolve => { finishImage = resolve; });
  await delayed.route('**/assets/app/v4/estoque.webp', async (route) => {
    await waitForImage;
    await route.continue();
  });
  await delayed.goto(base);
  const request = delayed.waitForRequest('**/assets/app/v4/estoque.webp');
  await delayed.getByRole('button', { name: 'Estoque', exact: true }).click();
  await request;
  assert.equal(await delayed.locator('#tela-inicio').isVisible(), true);
  assert.equal(await delayed.locator('[data-demo-current]').textContent(), '01');
  finishImage();
  await delayed.locator('#tela-estoque[data-current]').waitFor();
  assert.equal(await delayed.locator('[data-demo-current]').textContent(), '03');
  await delayed.close();

  const fallback = await browser.newPage({ javaScriptEnabled: false, colorScheme: 'dark', viewport: { width: 390, height: 844 } });
  await fallback.goto(base);
  assert.equal(await fallback.locator('.demo-slide:visible').count(), 4);
  assert.equal(await fallback.locator('.demo-slide img').count(), 4);
  assert.equal(await fallback.locator('.demo-controls:visible').count(), 0);
  assert.equal(await fallback.locator('.brand img').count(), 1);
  assert.match(await fallback.locator('.brand img').evaluate(image => image.currentSrc), /casa-lockup-dark\.svg$/);
  await fallback.close();

  const configured = await browser.newPage();
  await configured.route('**/assets/home.js?v=*', async route => {
    const response = await route.fetch();
    const example = (await response.text()).replace('const PLAY_STORE_URL = null;', 'const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.example.casa";');
    await route.fulfill({ response, body: example });
  });
  await configured.route('https://play.google.com/store/apps/details?id=com.example.casa', route => route.fulfill({ body: 'Resposta simulada de QA' }));
  await configured.goto(base);
  await configured.getByRole('link', { name: 'Baixar o CASA na Google Play' }).click();
  assert.equal(configured.url(), 'https://play.google.com/store/apps/details?id=com.example.casa');
  await configured.close();
  results.push('Showcase: quatro imagens, toque, setas/teclado, foco, anúncio, contador, geometria estável em cinco larguras, sem JS e fixture da badge ativa');
}

async function testLegalAnchors() {
  const expected = new Map([['privacidade', 12], ['termos', 11], ['exclusao', 6], ['suporte', 8]]);
  let checkedLinks = 0;
  for (const width of [390, 768, 1440]) {
    for (const colorScheme of ['light', 'dark']) {
      const page = await browser.newPage({ viewport: { width, height: 900 }, colorScheme, reducedMotion: 'reduce' });
      const errors = [];
      page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
      page.on('pageerror', error => errors.push(error.message));
      for (const [slug, count] of expected) {
        const response = await page.goto(base + slug + '.html');
        assert.equal(response.status(), 200, slug);
        if (['exclusao', 'suporte'].includes(slug)) {
          const mail = page.locator('.legal-mail');
          assert.equal(await mail.isVisible(), true);
          const destination = new URL(await mail.getAttribute('href'));
          assert.equal(destination.pathname, 'joao.henrique7950@gmail.com');
          assert.equal(destination.searchParams.get('subject'), slug === 'exclusao' ? 'Exclusão de conta — CASA' : 'Suporte técnico — CASA');
        }
        const nav = page.getByRole('navigation', { name: 'Nesta página' });
        const links = nav.getByRole('link');
        assert.equal(await links.count(), count, slug);
        assert.equal(await page.locator('.legal-article section').count(), count, slug);
        for (let index = 0; index < count; index++) {
          const href = await links.nth(index).getAttribute('href');
          assert.match(href, /^#[a-z0-9-]+$/, slug);
          await links.nth(index).click();
          assert.equal(await page.locator('h2:target').getAttribute('id'), href.slice(1), slug);
          checkedLinks++;
        }
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, `${slug} ${width} ${colorScheme}`);
      }
      assert.deepEqual(errors, []);
      await page.close();
    }
  }
  results.push(`Navegação jurídica: ${checkedLinks} ativações em 37 âncoras (4 páginas × 3 larguras × 2 temas)`);
}

async function testPlayback() {
  const desktop = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const mediaUrls = [];
  desktop.on('response', response => {
    if (response.url().endsWith('/casa-promo-v4.mp4')) mediaUrls.push(response.status());
  });
  await desktop.goto(base);
  await waitFor(desktop, () => {
    const video = document.querySelector('video');
    return video.currentTime > .35 && !video.paused && video.muted && video.videoWidth === 576 && video.videoHeight === 1024;
  });
  assert.ok(mediaUrls.some(status => [200, 206].includes(status)));
  await screenshot(desktop, 'autoplay-desktop-1440');
  await desktop.locator('footer').scrollIntoViewIfNeeded();
  await waitFor(desktop, () => document.querySelector('video').paused);
  await desktop.evaluate(() => scrollTo(0, 0));
  await waitFor(desktop, () => !document.querySelector('video').paused);
  await desktop.evaluate(() => {
    Object.defineProperty(document, 'hidden', { configurable: true, value: true });
    document.dispatchEvent(new Event('visibilitychange'));
  });
  await waitFor(desktop, () => document.querySelector('video').paused);
  await desktop.evaluate(() => {
    delete document.hidden;
    document.dispatchEvent(new Event('visibilitychange'));
  });
  await waitFor(desktop, () => !document.querySelector('video').paused);
  await desktop.getByRole('button', { name: 'Pausar', exact: true }).click();
  await desktop.locator('footer').scrollIntoViewIfNeeded();
  await desktop.evaluate(() => scrollTo(0, 0));
  await desktop.waitForTimeout(350);
  assert.equal(await desktop.locator('video').evaluate(video => video.paused), true);
  await desktop.close();

  const mobile = await browser.newPage({ ...devices['Pixel 7'] });
  let requested = 0;
  mobile.on('request', request => { if (request.url().endsWith('/casa-promo-v4.mp4')) requested++; });
  await mobile.goto(base);
  await mobile.locator('.film-window').scrollIntoViewIfNeeded();
  await mobile.waitForTimeout(450);
  assert.equal(requested, 0);
  await mobile.getByRole('button', { name: 'Reproduzir', exact: true }).click();
  await waitFor(mobile, () => document.querySelector('video').currentTime > .25);
  await screenshot(mobile, 'reproducao-mobile');
  await mobile.getByRole('button', { name: 'Ativar som' }).click();
  assert.equal(await mobile.locator('video').evaluate(video => video.muted), false);
  await mobile.getByRole('button', { name: 'Pausar', exact: true }).click();
  await waitFor(mobile, () => document.querySelector('video').paused);
  await mobile.close();

  for (const scenario of ['reduced', 'save-data', 'blocked', 'offline']) {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      reducedMotion: ['reduced', 'offline'].includes(scenario) ? 'reduce' : 'no-preference',
    });
    const page = await context.newPage();
    let requests = 0;
    page.on('request', request => { if (request.url().endsWith('/casa-promo-v4.mp4')) requests++; });
    if (scenario === 'save-data') await page.addInitScript(() => {
      Object.defineProperty(navigator.connection, 'saveData', { value: true });
    });
    if (scenario === 'blocked') await page.addInitScript(() => {
      const play = HTMLMediaElement.prototype.play;
      let blocked = false;
      HTMLMediaElement.prototype.play = function () {
        if (!blocked) {
          blocked = true;
          return Promise.reject(new DOMException('Autoplay blocked for test', 'NotAllowedError'));
        }
        return play.call(this);
      };
    });
    await page.goto(base);
    await page.locator('.film-window').scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    assert.equal(requests, 0, scenario);
    assert.equal(await page.locator('video').evaluate(video => video.paused), true, scenario);
    if (scenario === 'offline') {
      await context.setOffline(true);
      await page.getByRole('button', { name: 'Reproduzir', exact: true }).click();
      await waitFor(page, () => !document.querySelector('.film-poster').hidden);
      assert.equal(await page.locator('.film-poster').evaluate(image => image.complete && image.naturalWidth > 0), true);
      assert.match(await page.getByRole('status').filter({ hasText: 'O vídeo não carregou' }).textContent(), /Tente reproduzir/);
      assert.equal(await page.locator('video').getAttribute('aria-describedby'), 'film-alt');
      await screenshot(page, 'video-offline');
      await context.setOffline(false);
      await page.getByRole('button', { name: 'Reproduzir', exact: true }).click();
      await waitFor(page, () => document.querySelector('video').currentTime > .25);
    } else {
      await page.getByRole('button', { name: 'Reproduzir', exact: true }).click();
      await waitFor(page, () => document.querySelector('video').currentTime > .25);
    }
    await context.close();
  }

  const range = await fetch(base + 'assets/video/casa-promo-v4.mp4', { headers: { Range: 'bytes=0-63' } });
  assert.equal(range.status, 206);
  assert.equal(range.headers.get('content-range'), 'bytes 0-63/1870637');
  assert.equal(range.headers.get('content-type'), 'video/mp4');
  assert.equal((await range.arrayBuffer()).byteLength, 64);
  results.push('Vídeo H.264 decodificado: autoplay mudo, pausa fora da tela e visibilidade simulada, acionamento mobile, movimento reduzido, economia de dados, autoplay bloqueado, offline com recuperação, HTTP 206');
}

(async () => {
  const { createPreview } = await import('./preview.mjs');
  preview = createPreview();
  await new Promise((resolve) => preview.listen(0, '127.0.0.1', resolve));
  base = `http://127.0.0.1:${preview.address().port}/CASA-Legal/`;
  if (output) await mkdir(output, { recursive: true });
  browser = await chromium.launch({
    executablePath: process.env.CASA_CHROMIUM || undefined,
    args: ['--no-sandbox'],
  });
  for (const test of [testNavigation, testProduct, testLegalAnchors, testPlayback, testResponsiveLayouts]) await test();
  for (const result of results) console.log(`PASS: ${result}`);
  if (!axeSource) console.log('NOT_RUN: axe-core (CASA_AXE_PATH ausente)');
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
}).finally(async () => {
  await browser?.close();
  preview?.close();
});
