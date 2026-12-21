const root = document.documentElement
const language = document.getElementById('language')
const copy = document.getElementById('copy')
const feedback = document.querySelector('[role=status]')
const description = document.querySelector('meta[name=description]')
const original = description.content
let timer

function localize(en) {
  root.lang = en ? 'en' : 'zh-CN'
  document.title = en ? 'Yunfei Gong 龚云飞 · Shenzhen University' : '龚云飞 Yunfei Gong · 深圳大学'
  description.content = en ? 'Yunfei Gong (龚云飞), PhD student at Shenzhen University. Digital human reconstruction, 3D and 4D Gaussian splatting and multi-view crowd analysis.' : original
  language.ariaLabel = en ? '切换至中文' : 'Switch to English'
  copy.title = copy.ariaLabel = en ? 'Copy email address' : '复制邮箱'
  feedback.textContent = ''
}
localize(new URLSearchParams(location.search).get('lang') === 'en')
language.hidden = false
language.onclick = () => {
  const en = root.lang !== 'en'
  localize(en)
  const url = new URL(location.href)
  if (en) url.searchParams.set('lang', 'en')
  else url.searchParams.delete('lang')
  if (url.protocol !== 'file:') history.replaceState(null, '', url)
}
copy.hidden = !navigator.clipboard?.writeText
copy.onclick = async () => {
  const en = root.lang === 'en'
  try {
    await navigator.clipboard.writeText(copy.previousElementSibling.textContent)
    feedback.textContent = en ? 'Copied' : '已复制'
  } catch {
    feedback.textContent = en ? 'Please copy manually' : '请手动复制'
  }
  clearTimeout(timer)
  timer = setTimeout(() => feedback.textContent = '', 2500)
}

const viewer = document.getElementById('viewer')
const viewport = viewer.querySelector('.viewport')
const diagram = viewport.querySelector('img')
const zoom = document.getElementById('zoom')
function setZoom(expanded) {
  viewport.classList.toggle('expanded', expanded)
  zoom.setAttribute('aria-pressed', String(expanded))
  zoom.textContent = root.lang === 'en' ? (expanded ? 'Fit' : 'Zoom') : (expanded ? '适应窗口' : '放大')
  viewport.scrollTo(0, 0)
}
if (viewer.showModal) {
  for (const link of document.querySelectorAll('.pipeline')) {
    link.setAttribute('aria-haspopup', 'dialog')
    link.onclick = event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
      event.preventDefault()
      const article = link.closest('article')
      const label = link.querySelector(root.lang === 'en' ? 'span[lang]' : 'span:not([lang])').textContent
      document.getElementById('figure-title').textContent = label
      const source = document.getElementById('source')
      const pdf = article.querySelector('.links a')
      source.hidden = !pdf
      if (pdf) source.href = pdf.href + (link.dataset.page ? '#page=' + link.dataset.page : '')
      else source.removeAttribute('href')
      diagram.alt = label
      diagram.src = link.href
      setZoom(false)
      viewer.showModal()
    }
  }
  diagram.onclick = zoom.onclick = () => setZoom(!viewport.classList.contains('expanded'))
  document.getElementById('dismiss').onclick = () => viewer.close()
  viewer.onclick = event => {
    if (event.target === viewer) viewer.close()
  }
}
