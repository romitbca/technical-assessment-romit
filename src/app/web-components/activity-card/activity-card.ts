import { skeletonStyles } from '../shared/skeleton-styles';
import { BaseCardComponent } from '../shared/base-card-component';

const styles = `
  :host {
    display: block;
  }

  .mini-card {
    background: var(--ion-color-white);
    border-radius: 16px;
    box-shadow: none;
    margin: 0 !important;
  }

  .card-content {
    padding: 10px;
  }

  .mini-row {
    display: flex;
    flex-direction: column;
    gap: 15px;
  }

  .texts {
    flex: 1;
  }

  .title {
    font-weight: 500;
  }

  .subtitle {
    font-size: 0.75rem;
    color: #1e8259;
  }

  ion-icon {
    width: 24px;
    height: 24px;
    font-size: 24px;
  }

  .skeleton-icon {
    width: 24px;
    height: 24px;
    border-radius: 50%;
  }

  .skeleton-title {
    height: 1.2em;
    width: 80px;
  }

  .skeleton-subtitle {
    height: 1em;
    width: 100px;
  }

  ${skeletonStyles}
`;

export class ActivityCard extends BaseCardComponent {
	constructor() {
		super();
		this.attachShadow({ mode: 'open' });
		this.render();
	}

	render() {
		if (!this.shadowRoot) return;

		this.shadowRoot.innerHTML = `
      <style>${styles}</style>
      <div class="mini-card">
        <div class="card-content">
          <!-- Skeleton Loading -->
          <div class="skeleton-container content-hidden">
            <div class="mini-row">
              <div class="skeleton-icon skeleton"></div>
              <div class="texts">
                <div class="skeleton-title skeleton"></div>
                <div class="skeleton-subtitle skeleton"></div>
              </div>
            </div>
          </div>
          
          <!-- Actual Content -->
          <div class="content">
            <div class="mini-row">
              <ion-icon name="swap-horizontal-outline"></ion-icon>
              <div class="texts">
                <div class="title">Activity</div>
                <div class="subtitle">+26 Avios</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
		this.updateLoadingState();
	}
}

if (!customElements.get('activity-card')) {
	customElements.define('activity-card', ActivityCard);
}

