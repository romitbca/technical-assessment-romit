
export abstract class BaseCardComponent extends HTMLElement {
	protected isLoading = false;

	static get observedAttributes() {
		return ['loading'];
	}

	connectedCallback() {
		setTimeout(() => {
			this.isLoading = this.hasAttribute('loading');
			this.updateLoadingState();
		}, 0);

		this.isLoading = this.hasAttribute('loading');
		this.updateLoadingState();
	}

	attributeChangedCallback(name: string, oldValue: string, newValue: string) {
		if (name === 'loading') {
			this.isLoading = this.hasAttribute('loading');
			this.updateLoadingState();
		}
	}

	protected updateLoadingState() {
		const content = this.shadowRoot?.querySelector('.content');
		const skeleton = this.shadowRoot?.querySelector('.skeleton-container');

		if (content && skeleton) {
			if (this.isLoading) {
				content.classList.add('content-hidden');
				skeleton.classList.remove('content-hidden');
			} else {
				content.classList.remove('content-hidden');
				skeleton.classList.add('content-hidden');
			}
		}
	}
}

