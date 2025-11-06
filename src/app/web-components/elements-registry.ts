// Import Web Components - they self-register via customElements.define()
import './avios-card/avios-card';
import './qpoints-card/qpoints-card';
import './activity-card/activity-card';
import './benefits-card/benefits-card';

export function registerCustomElements() {
	// Web Components are already registered via their module imports above
	// This function is kept for backward compatibility but does nothing
}

