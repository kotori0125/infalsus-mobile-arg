<script>
import { computed, createCommentVNode, defineComponent, h } from 'vue'
import { useRouter } from 'vue-router'
import { useStageStatus } from '../../composables/useStageStatus.js'

export default defineComponent({
  setup() {
    const router = useRouter()
    const status = useStageStatus('p2', value => {
      if (value.record_received) router.replace('/p2/echo')
    })
    const hint = computed(() => status.value?.failed_attempts >= 10
      ? "Don't do anything."
      : 'It seems you found this place, but there is no sound here.')
    // Explicit comment vnode survives production template comment stripping.
    return () => h('main', { class: 'silence', key: hint.value }, [createCommentVNode(hint.value)])
  },
})
</script>

<style scoped>
.silence { position: fixed; inset: 0; background: #000; }
</style>
