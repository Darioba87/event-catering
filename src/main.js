import './style.css'

const header = document.querySelector('.site-header')
const hero = document.querySelector('.hero')
const heroStage = document.querySelector('.hero-stage')
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
const heroMotion = window.matchMedia(
  '(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)',
)
let lightFrame = 0
let scrollFrame = 0
let departure = 0

function updateHeroScroll() {
  scrollFrame = 0
  const bounds = hero.getBoundingClientRect()
  header.toggleAttribute('data-over-hero', bounds.bottom > header.offsetHeight)

  const progress = reducedMotion.matches ? 0 : Math.max(0, Math.min(1, -bounds.top / (bounds.height * .64)))
  if (progress === departure) return

  departure = progress
  hero.style.setProperty('--hero-departure', String(departure))
}

function scheduleHeroScroll() {
  if (!scrollFrame) scrollFrame = requestAnimationFrame(updateHeroScroll)
}

window.addEventListener('scroll', scheduleHeroScroll, { passive: true })
window.addEventListener('resize', scheduleHeroScroll)
reducedMotion.addEventListener('change', scheduleHeroScroll)
updateHeroScroll()

heroStage.addEventListener('pointermove', (event) => {
  if (!heroMotion.matches || event.pointerType !== 'mouse') return

  heroStage.setAttribute('data-lit', '')
  cancelAnimationFrame(lightFrame)
  lightFrame = requestAnimationFrame(() => {
    const bounds = heroStage.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width
    const y = (event.clientY - bounds.top) / bounds.height

    heroStage.style.setProperty('--hatch-x', `${-38 + x * 110}%`)
    heroStage.style.setProperty('--hatch-y', `${-10 + y * 24}%`)
    heroStage.style.setProperty('--wagen-yaw', `${(x - .5) * 13}deg`)
    heroStage.style.setProperty('--wagen-pitch', `${(.5 - y) * 5}deg`)
  })
})

function resetHeroLight() {
  cancelAnimationFrame(lightFrame)
  heroStage.removeAttribute('data-lit')
  heroStage.style.removeProperty('--wagen-yaw')
  heroStage.style.removeProperty('--wagen-pitch')
}

heroStage.addEventListener('pointerleave', resetHeroLight)
heroStage.addEventListener('pointercancel', resetHeroLight)
heroMotion.addEventListener('change', resetHeroLight)

const heroControls = document.querySelector('.hero-tools')
const heroDetail = heroControls.querySelector('.hero-detail')
const themeSwitch = document.querySelector('.theme-switch')
const themeButtons = [...themeSwitch.querySelectorAll('button')]
const themeColor = document.querySelector('meta[name="theme-color"]')
const systemTheme = window.matchMedia('(prefers-color-scheme: dark)')
let explicitTheme

try {
  explicitTheme = localStorage.getItem('catering-theme')
} catch {
  // The switch remains usable when storage is disabled.
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme
  themeColor.content = getComputedStyle(document.documentElement).getPropertyValue('--hero-ground').trim()
  themeButtons.forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.themeOption === theme))
  })
}

function followSystemTheme() {
  if (explicitTheme === 'light' || explicitTheme === 'dark') return
  applyTheme(systemTheme.matches ? 'dark' : 'light')
}

applyTheme(document.documentElement.dataset.theme || 'light')
themeSwitch.hidden = false
systemTheme.addEventListener('change', followSystemTheme)

themeButtons.forEach((button) => {
  button.addEventListener('click', () => {
    explicitTheme = button.dataset.themeOption
    applyTheme(explicitTheme)
    try {
      localStorage.setItem('catering-theme', explicitTheme)
    } catch {
      // The current page still reflects the selection.
    }
  })
})

heroControls.hidden = false
heroDetail.addEventListener('click', () => {
  const detail = heroStage.toggleAttribute('data-detail')
  heroDetail.setAttribute('aria-pressed', String(detail))
})

const menuButton = document.querySelector('.menu-button')
const navigation = document.querySelector('.site-nav')
const mobile = window.matchMedia('(max-width: 899px)')

function setMenu(open) {
  menuButton.setAttribute('aria-expanded', String(open))
  navigation.dataset.collapsed = String(!open)
}

menuButton.hidden = false
setMenu(false)

menuButton.addEventListener('click', () => {
  setMenu(menuButton.getAttribute('aria-expanded') === 'false')
})

mobile.addEventListener('change', () => setMenu(false))

header.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && mobile.matches && menuButton.getAttribute('aria-expanded') === 'true') {
    setMenu(false)
    menuButton.focus()
  }
})

header.addEventListener('click', (event) => {
  if (mobile.matches && event.target.closest('.site-nav a, .header-cta')) setMenu(false)
})

header.addEventListener('focusout', (event) => {
  if (mobile.matches && event.relatedTarget && !header.contains(event.relatedTarget)) setMenu(false)
})

new ResizeObserver(() => {
  document.documentElement.style.setProperty('--measured-header-height', `${header.offsetHeight}px`)
}).observe(header)

const referenceTrack = document.querySelector('#referenzlogos')
const referenceCarousel = document.querySelector('.reference-carousel')
const referenceWindow = document.querySelector('.reference-window')
const referenceControls = document.querySelector('.reference-controls')
const [previousReference, referencePlayback, nextReference] = referenceControls.querySelectorAll('button')
const referenceStatus = document.querySelector('#referenzstatus')
const references = [...referenceTrack.children]
const referenceCycleMs = 32000
const referenceStepMs = referenceCycleMs / references.length
let referenceInView = false
let referenceHovered = false
let referenceScrolling = false
let referencePaused = false
let scrollPauseTimer
let touchStart

const copies = references.map((reference) => {
  const copy = reference.cloneNode(true)
  copy.setAttribute('aria-hidden', 'true')
  return copy
})
referenceTrack.append(...copies)
referenceTrack.removeAttribute('tabindex')
referenceCarousel.dataset.loop = ''
referenceControls.hidden = false

const referenceAnimation = referenceTrack.animate(
  [{ transform: 'translateX(0)' }, { transform: 'translateX(0)' }],
  { duration: referenceCycleMs, iterations: Infinity },
)
referenceAnimation.pause()

function measureReferenceLoop() {
  const distance = copies[0].offsetLeft - references[0].offsetLeft
  referenceAnimation.effect.setKeyframes([
    { transform: 'translateX(0)' },
    { transform: `translateX(-${distance}px)` },
  ])
}

function syncReferencePlayback() {
  referencePlayback.hidden = reducedMotion.matches
  const active = document.activeElement
  const focused = referenceCarousel.contains(active) && active !== referencePlayback
  if (referenceInView && !document.hidden && !reducedMotion.matches &&
      !referencePaused && !referenceHovered && !referenceScrolling && !focused && !touchStart) {
    referenceAnimation.play()
  } else {
    referenceAnimation.pause()
  }
}

function moveReferences(direction) {
  const step = (referenceAnimation.currentTime ?? 0) / referenceStepMs
  const next = direction > 0 ? Math.floor(step) + 1 : Math.ceil(step) - 1
  const index = ((next % references.length) + references.length) % references.length
  referenceAnimation.currentTime = index * referenceStepMs
  referenceStatus.textContent = references[index].querySelector('strong').textContent
}

previousReference.addEventListener('click', () => moveReferences(-1))
nextReference.addEventListener('click', () => moveReferences(1))
referencePlayback.addEventListener('click', () => {
  referencePaused = !referencePaused
  referencePlayback.textContent = referencePaused ? 'Abspielen' : 'Pause'
  syncReferencePlayback()
})

referenceCarousel.addEventListener('pointerenter', (event) => {
  if (event.pointerType !== 'mouse') return
  referenceHovered = true
  syncReferencePlayback()
})
referenceCarousel.addEventListener('pointerleave', (event) => {
  if (event.pointerType !== 'mouse') return
  referenceHovered = false
  syncReferencePlayback()
})
referenceCarousel.addEventListener('focusin', syncReferencePlayback)
referenceCarousel.addEventListener('focusout', () => queueMicrotask(syncReferencePlayback))
referenceWindow.addEventListener('pointerdown', (event) => {
  if (event.pointerType !== 'touch' || !event.isPrimary) return
  touchStart = { x: event.clientX, y: event.clientY }
  syncReferencePlayback()
})
referenceWindow.addEventListener('pointerup', (event) => {
  if (!touchStart || !event.isPrimary) return
  const delta = event.clientX - touchStart.x
  if (Math.abs(delta) > 28 && Math.abs(delta) > Math.abs(event.clientY - touchStart.y)) {
    moveReferences(delta < 0 ? 1 : -1)
  }
  touchStart = undefined
  syncReferencePlayback()
})
referenceWindow.addEventListener('pointercancel', () => {
  touchStart = undefined
  syncReferencePlayback()
})
window.addEventListener('scroll', () => {
  if (!referenceInView) return
  referenceScrolling = true
  syncReferencePlayback()
  clearTimeout(scrollPauseTimer)
  scrollPauseTimer = setTimeout(() => {
    referenceScrolling = false
    syncReferencePlayback()
  }, 300)
}, { passive: true })
document.addEventListener('visibilitychange', syncReferencePlayback)
reducedMotion.addEventListener('change', () => {
  if (reducedMotion.matches) {
    const step = Math.round((referenceAnimation.currentTime ?? 0) / referenceStepMs)
    referenceAnimation.currentTime = step * referenceStepMs
  }
  syncReferencePlayback()
})
new ResizeObserver(measureReferenceLoop).observe(referenceWindow)
new IntersectionObserver(([entry]) => {
  referenceInView = entry.isIntersecting
  syncReferencePlayback()
}).observe(referenceWindow)
measureReferenceLoop()
syncReferencePlayback()

const form = document.querySelector('#anfrage-form')
const formResult = document.querySelector('#anfrage-ergebnis')
const offer = document.querySelector('#angebot')
const date = document.querySelector('#datum')
const notes = document.querySelector('#wuensche')
const notesCount = document.querySelector('#wuensche-zaehler')
const offerHint = document.querySelector('#angebot-hinweis')
const fields = [...form.querySelectorAll('input, select')]
const summaryFields = [...formResult.querySelectorAll('dd')]
const dateFormat = new Intl.DateTimeFormat('de-DE', { dateStyle: 'long', timeZone: 'UTC' })
const numberFormat = new Intl.NumberFormat('de-DE')
const offerHints = {
  imbiss: 'Passt zu einer herzhaften Auswahl mit Imbissklassikern.',
  eis: 'Schreiben Sie bei den Wünschen gern dazu, ob Sie Eiswagen oder Softeis bevorzugen.',
  beides: 'Kombinieren Sie Imbissklassiker mit Eis für Ihre Gäste.',
  offen: 'Sie können bei den Wünschen beschreiben, was Ihnen wichtig ist.',
}
const fieldInstructions = {
  angebot: 'Bitte wählen Sie ein Catering oder „Noch offen“.',
  datum: 'Bitte geben Sie ein gültiges Veranstaltungsdatum ein.',
  gaeste: 'Bitte geben Sie eine ganze Zahl ab 1 ein.',
  ort: 'Bitte geben Sie einen Ort oder eine Postleitzahl ein.',
}

function updateMinimumDate() {
  const today = new Date()
  const year = today.getFullYear()
  const month = String(today.getMonth() + 1).padStart(2, '0')
  const day = String(today.getDate()).padStart(2, '0')

  date.min = `${year}-${month}-${day}`
}

function showInquiry() {
  form.hidden = false
  formResult.hidden = true
}

function validateField(field) {
  const error = document.getElementById(`${field.id}-fehler`)
  const valid = field.validity.valid
  if (valid) field.removeAttribute('aria-invalid')
  else field.setAttribute('aria-invalid', 'true')

  error.textContent = valid ? '' : field.validity.rangeUnderflow && field === date
    ? 'Bitte wählen Sie das heutige Datum oder einen späteren Termin.'
    : fieldInstructions[field.id]
  error.hidden = valid
  return valid
}

function updateOfferHint() {
  offerHint.textContent = offerHints[offer.value] ?? 'Wählen Sie, was Sie für Ihre Feier planen.'
}

function updateNotesCount() {
  notesCount.textContent = `${numberFormat.format(notes.value.length)} / ${numberFormat.format(notes.maxLength)}`
}

form.querySelector('fieldset').disabled = false
form.noValidate = true
updateMinimumDate()
date.addEventListener('focus', updateMinimumDate)
offer.addEventListener('change', updateOfferHint)
notes.addEventListener('input', updateNotesCount)
form.addEventListener('input', (event) => {
  if (event.target.hasAttribute('aria-invalid')) validateField(event.target)
})

const requestedOffer = new URLSearchParams(location.search).get('angebot')
if (Object.hasOwn(offerHints, requestedOffer)) {
  offer.value = requestedOffer
  updateOfferHint()
}

form.addEventListener('submit', (event) => {
  event.preventDefault()
  updateMinimumDate()
  const invalidFields = fields.filter((field) => !validateField(field))
  if (invalidFields.length) {
    invalidFields[0].focus()
    return
  }

  const values = [
    offer.selectedOptions[0].textContent,
    dateFormat.format(new Date(date.valueAsNumber)),
    document.querySelector('#gaeste').value,
    document.querySelector('#ort').value.trim(),
    notes.value.trim(),
  ]
  summaryFields.forEach((field, index) => { field.textContent = values[index] })
  document.querySelector('#ergebnis-zusatz').hidden = !notes.value.trim()
  form.hidden = true
  formResult.hidden = false
  formResult.querySelector('h3').focus()
})

document.querySelector('#anfrage-bearbeiten').addEventListener('click', () => {
  showInquiry()
  offer.focus()
})

document.querySelector('#anfrage-neu').addEventListener('click', () => {
  form.reset()
  summaryFields.forEach((field) => { field.textContent = '' })
  updateOfferHint()
  updateNotesCount()
  showInquiry()
  offer.focus()
})
