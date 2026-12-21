const root = document.documentElement
const language = document.getElementById('language')
const copy = document.getElementById('copy')
const feedback = document.querySelector('[role=status]')
const description = document.querySelector('meta[name=description]')
const original = description.content
let timer

function localize(en) {
  root.lang = en ? 'en' : 'zh-CN'
  document.title = 'Yunfei Gong · ' + (en ? 'Shenzhen University' : '深圳大学')
  description.content = en ? 'Yunfei Gong, PhD student at Shenzhen University. Digital human reconstruction, 3D and 4D Gaussian splatting and multi-view crowd analysis.' : original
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
