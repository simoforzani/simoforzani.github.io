# Simona Forzani Psicologa

Sito realizzato con [Jekyll](https://jekyllrb.com/) e pubblicato su GitHub Pages
all'indirizzo [www.simonaforzanipsicologa.it](https://www.simonaforzanipsicologa.it).

## Struttura del progetto

- `_config.yml` — impostazioni del sito. Telefono, indirizzo e altri dati di
  contatto sono centralizzati qui (`phone`, `address`, `albo`, `piva`, ecc.):
  modificarli solo lì, non nelle singole pagine.
- `_layouts/moderno.html` — unico layout del sito: nav, contenuto, footer.
- `_includes/moderno/` — blocchi riutilizzati tra le pagine (nav, footer,
  contatti, griglia servizi, icone SVG inline, il germoglio del logo...).
- `_pages/` — le pagine del sito (una per servizio, contatti, ecc.); la
  home è `index.html` nella radice del progetto.
- `_data/servizi.yml` — elenco dei servizi: nome, link, icona e descrizione.
  È l'unica fonte usata sia dalla home sia dalla pagina "Servizi", per
  evitare che i due elenchi vadano fuori sincrono.
- `_data/social.yml` — icone e link social mostrati nel footer.
- `css/modern.scss` — unico foglio di stile del sito (nessun framework
  esterno: niente Bootstrap, jQuery o Font Awesome).
- `js/moderno.js` — menu mobile, ombra della navbar allo scroll e comparsa
  progressiva delle sezioni: vanilla JS, nessuna libreria.
- `img/` — immagini del sito.
- `fonts/` — Playfair Display e Poppins ospitati sul nostro dominio, così il
  sito non chiama Google e i dati dei visitatori non escono verso terzi.

### Rigenerare i font

I file in `fonts/` sono in formato woff2 e contengono solo i caratteri
latini: 72 KB in tutto, contro gli 830 KB degli stessi font in `.ttf`.
Servono solo se un giorno occorressero altri pesi o un altro alfabeto.
Si parte dai `.ttf` scaricabili da [Google Fonts](https://fonts.google.com):

```bash
pip install fonttools brotli
pyftsubset playfair-display-500.ttf \
  --unicodes='U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+2074,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD' \
  --layout-features='*' --flavor=woff2 \
  --output-file=playfair-display-500.woff2
```

Poi si aggiunge il relativo blocco `@font-face` in cima a `css/modern.scss`.

## Vedere il sito in locale

Il sito viene compilato online dall'infrastruttura di GitHub Pages, che usa
una versione di Ruby già compatibile con la gem `github-pages` indicata nel
[`Gemfile`](Gemfile). **Quel Gemfile non va toccato** ed è pensato solo per
la build su GitHub.

In locale, su Ruby moderno (4.x), quella gem non funziona: fissa una
versione di Jekyll troppo vecchia. Per l'anteprima si usa quindi un secondo
file, [`Gemfile.dev`](Gemfile.dev), con un Jekyll aggiornato — serve solo
per vedere le modifiche sul proprio computer, non tocca la pubblicazione.

### 1. Installare Ruby (una tantum)

Il Ruby preinstallato su macOS è troppo vecchio. Installane uno aggiornato
con [Homebrew](https://brew.sh):

```bash
brew install ruby
```

Poi, nel terminale che userai per il progetto, anteponi questo Ruby al
`PATH` (aggiungilo alla fine di `~/.zshrc` per non doverlo ripetere ogni
volta):

```bash
export PATH="/opt/homebrew/opt/ruby/bin:$PATH"
```

Apri un nuovo terminale e verifica con `ruby -v`: deve mostrare una versione
4.x (non 2.6).

### 2. Installare le dipendenze del sito

Dalla cartella del progetto:

```bash
BUNDLE_GEMFILE=Gemfile.dev bundle config set --local path vendor/bundle
BUNDLE_GEMFILE=Gemfile.dev bundle install
```

### 3. Avviare il server locale

```bash
BUNDLE_GEMFILE=Gemfile.dev bundle exec jekyll serve --livereload
```

Poi apri [http://127.0.0.1:4000](http://127.0.0.1:4000) nel browser. Con
`--livereload` la pagina si aggiorna da sola ogni volta che salvi una
modifica.

Per fermare il server: Ctrl+C nel terminale.

### Comandi utili

- `BUNDLE_GEMFILE=Gemfile.dev bundle exec jekyll serve --livereload` — avvia l'anteprima locale
- `BUNDLE_GEMFILE=Gemfile.dev bundle exec jekyll build` — genera il sito statico in `_site/` senza avviarlo
- `BUNDLE_GEMFILE=Gemfile.dev bundle update` — aggiorna le gem di sviluppo

### Risoluzione problemi

- **`cannot load such file -- 2.6/ffi_c`** o simili → stai usando il Ruby di
  sistema (2.6) invece di quello installato con Homebrew: ripeti il punto 1
  e assicurati che `ruby -v` mostri una 4.x.
- **`undefined method 'tainted?'`** → hai lanciato `jekyll serve` con il
  `Gemfile` principale invece di `Gemfile.dev`. Ricontrolla di aver messo
  `BUNDLE_GEMFILE=Gemfile.dev` prima del comando.
- **`cannot load such file -- csv` / `bigdecimal` / `logger`** → mancano
  gem non più incluse di default in Ruby recente: sono già elencate in
  `Gemfile.dev`, basta rilanciare `bundle install` con quel Gemfile.
- Avvisi tipo `DEPRECATION WARNING [import] ... Dart Sass 3.0.0` in fase di
  build: sono avvisi del compilatore Sass sulla sintassi `@import`, non
  bloccano l'anteprima. Verranno risolti aggiornando i fogli di stile.

## Pubblicazione

Basta fare push su `master`: GitHub Pages ricompila il sito automaticamente
con il `Gemfile` principale. Non serve alcuna build manuale.
