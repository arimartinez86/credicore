export function toast(type: 'error' | 'success' | 'info' | 'warning', message: string) {
  window.dispatchEvent(new CustomEvent('credicore:toast', { detail: { type, message } }));
}

export default { error: (m: string) => toast('error', m), success: (m: string) => toast('success', m) };
