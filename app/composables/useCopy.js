export function useCopy() {
  const notice = useState('copy-notice', () => null)

  async function copy(text, message = `${text} copied`) {
    try {
      await navigator.clipboard.writeText(text)
      notice.value = { message }
    }
    catch {
      notice.value = { message: 'Select and copy manually', text }
    }
  }

  return { copy, notice }
}
