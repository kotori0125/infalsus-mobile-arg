// v-ripple 指令：点击按钮时产生水波涟漪
export const vRipple = {
  mounted(el) {
    el.addEventListener('click', (e) => {
      const rect = el.getBoundingClientRect()
      const size = Math.max(rect.width, rect.height)
      const x = e.clientX - rect.left - size / 2
      const y = e.clientY - rect.top - size / 2
      const span = document.createElement('span')
      span.className = 'ripple'
      span.style.cssText = `width:${size}px;height:${size}px;left:${x}px;top:${y}px`
      el.appendChild(span)
      span.addEventListener('animationend', () => span.remove())
    })
  },
}
