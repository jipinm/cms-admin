import { ref } from 'vue'

export const useRandomKey = () => {
	const randomKey = ref(Math.random())
	const resetRandomKey = () => {
		randomKey.value = Math.random()
	}
	return {
		randomKey,
		resetRandomKey,
	}
}
