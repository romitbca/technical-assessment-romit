import { skeletonStyles } from '../shared/skeleton-styles';
import { BaseCardComponent } from '../shared/base-card-component';

const styles = `
  :host {
    display: block;
  }

  .summary-card {
    background: var(--ion-color-white);
    color: var(--ion-color-dark);
    border-radius: 16px;
    box-shadow: none;
    cursor: pointer;
    transition: transform 0.2s ease-in-out;
    margin: 0 !important;
    width: 100%;
  }

  .summary-card:hover {
    outline: 1px solid var(--ion-color-primary);
    outline-offset: -1px;
  }

  .card-content-container {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .skeleton-container {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 20px 10px;
    width: 100%;
  }

  .content {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 20px 10px;
    width: 100%;
  }

  .card-header {
    font-size: 0.95rem;
    margin-bottom: 8px;
  }

  .value-row {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .avios-icon img {
    width: 24px;
    height: 24px;
    display: inline-block;
    vertical-align: middle;
    fill: currentColor;
    color: var(--ion-color-primary);
  }

  .value {
    font-size: 2.5rem;
    font-weight: 300;
    line-height: 2.5rem;
  }

  .skeleton-title {
    height: 1.5em;
    width: 60px;
    margin-bottom: 8px;
  }

  .skeleton-value {
    height: 2.5rem;
    width: 80px;
  }

  .skeleton-icon {
    width: 24px;
    height: 24px;
    border-radius: 50%;
  }

  .skeleton-chevron {
    width: 20px;
    height: 20px;
    border-radius: 50%;
  }

  ${skeletonStyles}
`;

interface AviosCardData {
	totalBalance: number;
}

export class AviosCard extends BaseCardComponent {
	// Local JSON data for Avios balance
	private aviosData: AviosCardData = {
		totalBalance: 267
	};

	constructor() {
		super();
		this.attachShadow({ mode: 'open' });
		this.render();
	}

	override connectedCallback() {
		super.connectedCallback();
		const card = this.shadowRoot?.querySelector('.summary-card');
		if (card) {
			card.addEventListener('click', this.handleClick.bind(this));
		}
	}

	disconnectedCallback() {
		const card = this.shadowRoot?.querySelector('.summary-card');
		if (card) {
			card.removeEventListener('click', this.handleClick.bind(this));
		}
	}

	handleClick() {
		if (!this.isLoading) {
			const event = new CustomEvent('openAviosModal', { bubbles: true, composed: true });
			window.dispatchEvent(event);
		}
	}

	render() {
		if (!this.shadowRoot) return;

		this.shadowRoot.innerHTML = `
      <style>${styles}</style>
      <div class="summary-card">
        <div class="card-content-container">
          <!-- Skeleton Loading -->
          <div class="skeleton-container content-hidden">
            <div class="card-content">
              <div class="skeleton-title skeleton"></div>
              <div class="value-row">
                <div class="skeleton-icon skeleton"></div>
                <div class="skeleton-value skeleton"></div>
              </div>
            </div>
            <div class="skeleton-chevron skeleton"></div>
          </div>
          
          <!-- Actual Content -->
          <div class="content">
            <div class="card-content">
              <div class="card-header">
                <span class="label">Avios</span>
              </div>
              <div class="value-row">
                <span class="avios-icon">
                  <img src="assets/icon/triangle-shape.svg" alt="Avios Icon" class="icon-img" />
                </span>
                <span class="value">${this.aviosData.totalBalance}</span>
              </div>
            </div>
            <ion-icon name="chevron-forward-outline"></ion-icon>
          </div>
        </div>
      </div>
    `;
		this.updateLoadingState();
	}
}

if (!customElements.get('avios-card')) {
	customElements.define('avios-card', AviosCard);
}

